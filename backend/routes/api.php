<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\BoardController;
use App\Http\Controllers\Api\BoardListController;
use App\Http\Controllers\Api\CardController;
use App\Http\Controllers\Api\TagController;

Route::apiResource('boards', BoardController::class);
Route::apiResource('board-lists', BoardListController::class)->only(['store', 'update', 'destroy']);
Route::apiResource('cards', CardController::class)->except(['index']);
Route::apiResource('tags', TagController::class)->only(['store', 'destroy']);

Route::post('cards/{card}/tags', [CardController::class, 'attachTag']);
Route::delete('cards/{card}/tags/{tag}', [CardController::class, 'detachTag']);