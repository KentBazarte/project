<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        $exists = DB::table('admins')->where('admin_id', 'ADM-001')->exists();
        if (!$exists) {
            DB::table('admins')->insert([
                'admin_id' => 'ADM-001',
                'first_name' => 'System',
                'last_name' => 'Admin',
                'email' => 'admin@example.com',
                'phone' => '0000000000',
                'address' => 'HQ',
                'role' => 'Super Admin',
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}


