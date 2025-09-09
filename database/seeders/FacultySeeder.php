<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class FacultySeeder extends Seeder
{
    public function run(): void
    {
        $rows = [
            [
                'faculty_id' => 'FAC-001',
                'first_name' => 'Dr. Jane',
                'last_name' => 'Doe',
                'email' => 'jane.doe@example.com',
                'department' => 'Computer Science',
                'phone' => '3333333333',
                'office_location' => 'Bldg A, Room 101',
            ],
            [
                'faculty_id' => 'FAC-002',
                'first_name' => 'Prof. John',
                'last_name' => 'Miller',
                'email' => 'john.miller@example.com',
                'department' => 'Mathematics',
                'phone' => '4444444444',
                'office_location' => 'Bldg B, Room 202',
            ],
        ];

        foreach ($rows as $row) {
            $exists = DB::table('faculties')->where('faculty_id', $row['faculty_id'])->exists();
            if (!$exists) {
                DB::table('faculties')->insert(array_merge($row, [
                    'created_at' => now(),
                    'updated_at' => now(),
                ]));
            }
        }
    }
}
