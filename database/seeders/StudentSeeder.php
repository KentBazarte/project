<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class StudentSeeder extends Seeder
{
    public function run(): void
    {
        $rows = [
            [
                'student_id' => 'STU-001',
                'first_name' => 'Alice',
                'last_name' => 'Johnson',
                'email' => 'alice@example.com',
                'phone' => '1111111111',
                'address' => '123 Main St',
            ],
            [
                'student_id' => 'STU-002',
                'first_name' => 'Bob',
                'last_name' => 'Smith',
                'email' => 'bob@example.com',
                'phone' => '2222222222',
                'address' => '456 Oak Ave',
            ],
        ];

        foreach ($rows as $row) {
            $exists = DB::table('students')->where('student_id', $row['student_id'])->exists();
            if (!$exists) {
                DB::table('students')->insert(array_merge($row, [
                    'created_at' => now(),
                    'updated_at' => now(),
                ]));
            }
        }
    }
}
