<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Card extends Model
{
    protected $fillable = ['board_list_id', 'title', 'description', 'due_date', 'position', 'assigned_to'];

protected $casts = [
    'due_date' => 'date',
];

public function list()
{
    return $this->belongsTo(BoardList::class, 'board_list_id');
}

public function tags()
{
    return $this->belongsToMany(Tag::class, 'card_tag');
}

public function assignee()
{
    return $this->belongsTo(\App\Models\User::class, 'assigned_to');
}
}
