<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Card;
use App\Models\Tag;
use Illuminate\Http\Request;

class CardController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'board_list_id' => 'required|exists:board_lists,id',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'due_date' => 'nullable|date',
            'position' => 'nullable|integer',
            'assigned_to' => 'nullable|exists:users,id',
        ]);
        return Card::create($data)->load('tags', 'assignee');
    }

    public function show(Card $card)
    {
        return $card->load('tags', 'assignee');
    }

    public function update(Request $request, Card $card)
    {
        $data = $request->validate([
            'board_list_id' => 'sometimes|exists:board_lists,id',
            'title' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'due_date' => 'nullable|date',
            'position' => 'sometimes|integer',
            'assigned_to' => 'nullable|exists:users,id',
        ]);
        $card->update($data);
        return $card->load('tags', 'assignee');
    }

    public function destroy(Card $card)
    {
        $card->delete();
        return response()->noContent();
    }

    public function attachTag(Request $request, Card $card)
    {
        $data = $request->validate(['tag_id' => 'required|exists:tags,id']);
        $card->tags()->syncWithoutDetaching([$data['tag_id']]);
        return $card->load('tags');
    }

    public function detachTag(Card $card, Tag $tag)
    {
        $card->tags()->detach($tag->id);
        return $card->load('tags');
    }
}