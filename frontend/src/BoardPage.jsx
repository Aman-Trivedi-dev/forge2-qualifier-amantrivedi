import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  DndContext, closestCorners, PointerSensor, useSensor, useSensors,
} from '@dnd-kit/core';
import {
  SortableContext, useSortable, verticalListSortingStrategy, horizontalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import api from './api';
import './BoardPage.css';

function Card({ card }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: `card-${card.id}`,
    data: { type: 'card', card },
  });
  const style = { transform: CSS.Transform.toString(transform), transition };
  const isOverdue = card.due_date && new Date(card.due_date) < new Date();

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="task-card">
      <div className="task-card-title">{card.title}</div>
      {card.due_date && (
        <div className={`task-due ${isOverdue ? 'overdue' : ''}`}>
          {isOverdue ? '⚠ overdue · ' : 'due · '}{card.due_date}
        </div>
      )}
      {card.tags?.length > 0 && (
        <div className="task-tags">
          {card.tags.map((tag) => (
            <span key={tag.id} className="task-tag" style={{ background: tag.color }}>{tag.name}</span>
          ))}
        </div>
      )}
    </div>
  );
}

function List({ list, onAddCard }) {
  const { setNodeRef } = useSortable({ id: `list-${list.id}`, data: { type: 'list' } });
  const [newCardTitle, setNewCardTitle] = useState('');
  const cardIds = list.cards.map((c) => `card-${c.id}`);

  const submitCard = (e) => {
    e.preventDefault();
    if (!newCardTitle.trim()) return;
    onAddCard(list.id, newCardTitle);
    setNewCardTitle('');
  };

  return (
    <div className="list-column">
      <div className="list-header">
        <h3>{list.name}</h3>
        <span className="list-count">{list.cards.length}</span>
      </div>
      <div className="card-stack" ref={setNodeRef}>
        <SortableContext items={cardIds} strategy={verticalListSortingStrategy}>
          {list.cards.map((card) => <Card key={card.id} card={card} />)}
        </SortableContext>
      </div>
      <form onSubmit={submitCard}>
        <input
          className="add-card-input"
          value={newCardTitle}
          onChange={(e) => setNewCardTitle(e.target.value)}
          placeholder="+ add a card"
        />
      </form>
    </div>
  );
}

export default function BoardPage() {
  const { id } = useParams();
  const [board, setBoard] = useState(null);
  const [newListName, setNewListName] = useState('');
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const loadBoard = () => api.get(`/boards/${id}`).then((res) => setBoard(res.data));
  useEffect(() => { loadBoard(); }, [id]);

  const addList = async (e) => {
    e.preventDefault();
    if (!newListName.trim()) return;
    await api.post('/board-lists', { board_id: Number(id), name: newListName });
    setNewListName('');
    loadBoard();
  };

  const addCard = async (listId, title) => {
    await api.post('/cards', { board_list_id: listId, title });
    loadBoard();
  };

  const findListOfCard = (cardId) => board.lists.find((l) => l.cards.some((c) => `card-${c.id}` === cardId));

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    if (!over) return;
    const activeId = active.id;
    const overId = over.id;
    if (activeId === overId) return;

    const sourceList = findListOfCard(activeId);
    let destListId;
    if (String(overId).startsWith('list-')) {
      destListId = Number(String(overId).replace('list-', ''));
    } else {
      destListId = findListOfCard(overId)?.id;
    }
    if (!destListId) return;
    const cardId = Number(String(activeId).replace('card-', ''));

    setBoard((prev) => {
      const newLists = prev.lists.map((l) => ({ ...l, cards: [...l.cards] }));
      const srcList = newLists.find((l) => l.id === sourceList.id);
      const card = srcList.cards.find((c) => c.id === cardId);
      srcList.cards = srcList.cards.filter((c) => c.id !== cardId);
      newLists.find((l) => l.id === destListId).cards.push(card);
      return { ...prev, lists: newLists };
    });

    await api.put(`/cards/${cardId}`, { board_list_id: destListId });
  };

  if (!board) return <div className="board-page"><p style={{ color: '#fff' }}>Loading…</p></div>;
  const listIds = board.lists.map((l) => `list-${l.id}`);

  return (
    <div className="board-page">
      <div className="board-page-header">
        <div className="board-page-title">{board.name}</div>
        <Link to="/" className="board-back">← all boards</Link>
      </div>
      <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
        <div className="lists-row">
          <SortableContext items={listIds} strategy={horizontalListSortingStrategy}>
            {board.lists.map((list) => <List key={list.id} list={list} onAddCard={addCard} />)}
          </SortableContext>
          <form className="add-list-column" onSubmit={addList}>
            <input
              className="add-list-input"
              value={newListName}
              onChange={(e) => setNewListName(e.target.value)}
              placeholder="+ add a list"
            />
          </form>
        </div>
      </DndContext>
    </div>
  );
}