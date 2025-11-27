<?php

use App\Http\Controllers\RequestsController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UsersController;

// Authentication Routes
Route::post("/register", [UsersController::class, 'register']);
Route::post("/login", [UsersController::class, "login"]);

// Requests API Routes
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/requests', [RequestsController::class, 'index']);
    Route::get('/requests/user/{user_id}', [RequestsController::class, 'getByUserId']);
    Route::post('/helpform', [RequestsController::class, 'store']);
    Route::get('/request/{id}', [RequestsController::class, 'show']);
    Route::put('/request/{id}', [RequestsController::class, 'update']);
});

