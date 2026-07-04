<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BoardList;
use Illuminate\Http\Request;

class BoardListController extends Controller
{
    public function store(Request $request)
    {
        $data = $request->validate([
            'board_id' => 'required|exists:boards,id',
            'name' => 'required|string|max:255',
            'position' => 'nullable|integer',
        ]);
        return BoardList::create($data);
    }

    public function update(Request $request, BoardList $boardList)
    {
        $data = $request->validate([
            'name' => 'sometimes|string|max:255',
            'position' => 'sometimes|integer',
        ]);
        $boardList->update($data);
        return $boardList;
    }

    public function destroy(BoardList $boardList)
    {
        $boardList->delete();
        return response()->noContent();
    }
}