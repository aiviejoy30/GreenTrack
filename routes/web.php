<?php

use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\Auth\PasswordController;
use App\Http\Controllers\Auth\RegisterController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\SuperAdmin\AdminAccountController;
use Illuminate\Support\Facades\Route;

Route::redirect('/', '/login');

Route::middleware('guest')->group(function () {
    Route::get('/login', [LoginController::class, 'create'])->name('login');
    Route::post('/login', [LoginController::class, 'store']);
    Route::get('/register', [RegisterController::class, 'create']);
    Route::post('/register', [RegisterController::class, 'store'])->middleware('throttle:5,1');
});

Route::middleware('auth')->group(function () {
    Route::post('/logout', [LoginController::class, 'destroy']);
    Route::get('/change-password', [PasswordController::class, 'edit']);
    Route::put('/change-password', [PasswordController::class, 'update']);

    Route::get('/dashboard', DashboardController::class)
        ->middleware('role:super_admin,admin,volunteer')
        ->name('dashboard');

    Route::middleware('role:super_admin')->group(function () {
        Route::get('/admins', [AdminAccountController::class, 'index']);
        Route::post('/admins', [AdminAccountController::class, 'store']);
        Route::patch('/admins/{admin}/status', [AdminAccountController::class, 'toggle']);
    });
});