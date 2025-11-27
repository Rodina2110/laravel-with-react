<?php

use App\Http\Controllers\UsersController;
use Illuminate\Support\Facades\Route;


// Route::get('/', function () {
//     return view('welcome');
// });
// Catch-all route to handle React Router
Route::get('/{any}', function () {
    return view('welcome'); // Ensure you have a Blade file for React
})->where('any', '.*');


// Route::get('/', function () {
//     return view('layouts/app');
// });