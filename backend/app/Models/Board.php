<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Board extends Model
{
    protected $fillable = ['name'];

	public function lists()
	{
    	return $this->hasMany(BoardList::class)->orderBy('position');
	}

	public function tags()
	{
    	return $this->hasMany(Tag::class);
	}

	public function members()
	{
    	return $this->belongsToMany(\App\Models\User::class, 'board_user');
	}
}
