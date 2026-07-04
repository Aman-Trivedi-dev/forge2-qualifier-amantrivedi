import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from './api';
import './BoardsPage.css';

function timeAgo(dateStr) {
  const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function BoardsPage() {
  const [boards, setBoards] = useState([]);
  const [name, setName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/boards').then((res) => setBoards(res.data));
  }, []);

  const createBoard = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const res = await api.post('/boards', { name });
    setBoards([...boards, res.data]);
    setName('');
  };

  return (
    <div className="boards-page">
      <div className="boards-container">
        <div className="boards-header">
          <div className="boards-title">
            <span className="eyebrow">Pegboard / All Boards</span>
            My Boards
            <div className="boards-tagline">
              Every project pinned in one place — click a card to open its board, drag tasks between lists, and keep track of what's due.
            </div>
          </div>
          <form className="board-form" onSubmit={createBoard}>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="New board name"
            />
            <button type="submit">Pin a board</button>
          </form>
        </div>

        {boards.length === 0 ? (
          <p className="boards-empty">// no boards pinned yet — create one above</p>
        ) : (
          <>
            <div className="boards-count">{boards.length} board{boards.length !== 1 ? 's' : ''} pinned</div>
            <div className="boards-grid">
              {boards.map((board) => (
                <div key={board.id} className="board-tile" onClick={() => navigate(`/boards/${board.id}`)}>
                  <span className="board-tile-meta">{timeAgo(board.created_at)}</span>
                  <div className="board-tile-name">{board.name}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}