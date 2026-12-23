<?php

use App\Http\Controllers\StudentController;
use App\Models\Student;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    $students = Student::query()
        ->latest()
        ->limit(8)
        ->get();

    return inertia('welcome', [
        'students' => $students,
        'studentCount' => Student::count(),
    ]);
})->name('home');

Route::get('/students.json', fn () => Student::all());

Route::apiResource('students', StudentController::class);

Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', function () {
        return inertia('Dashboard');
    })->name('dashboard');

});
require __DIR__.'/settings.php';
