<?php

use App\Models\Student;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;

uses(RefreshDatabase::class);

it('shows the student directory homepage', function () {
    Student::factory()->count(2)->create();

    $this->get('/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('welcome')
            ->where('studentCount', 2)
            ->has('students', 2));
});

it('returns the student directory as JSON', function () {
    Student::factory()->count(3)->create();

    $this->getJson('/students.json')
        ->assertOk()
        ->assertJsonCount(3);
});
test('example', function () {
    $response = $this->get('/');

    $response->assertStatus(200);
});
