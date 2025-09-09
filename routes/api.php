<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\StudentController;
use App\Http\Controllers\Api\FacultyController;
use App\Http\Controllers\Api\RaperController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// Public API routes
Route::prefix('v1')->group(function () {
    // Students API
    Route::get('/students', [StudentController::class, 'index']);
    Route::get('/students/{id}', [StudentController::class, 'show']);
    Route::post('/students', [StudentController::class, 'store']);
    Route::put('/students/{id}', [StudentController::class, 'update']);
    Route::delete('/students/{id}', [StudentController::class, 'destroy']);
    
    // Faculty API
    Route::get('/faculties', [FacultyController::class, 'index']);
    Route::get('/faculties/{id}', [FacultyController::class, 'show']);
    Route::post('/faculties', [FacultyController::class, 'store']);
    Route::put('/faculties/{id}', [FacultyController::class, 'update']);
    Route::delete('/faculties/{id}', [FacultyController::class, 'destroy']);
    
    // Raper API
    Route::get('/rapers', [RaperController::class, 'index']);
    Route::get('/rapers/{id}', [RaperController::class, 'show']);
    Route::post('/rapers', [RaperController::class, 'store']);
    Route::put('/rapers/{id}', [RaperController::class, 'update']);
    Route::delete('/rapers/{id}', [RaperController::class, 'destroy']);
});
