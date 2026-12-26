<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class BarangaySeeder extends Seeder
{
    public function run(): void
    {
        $names = [
            'Aplaya', 'Balabag', 'Binaton', 'Cogon', 'Colorado', 'Dawis', 'Dulangan',
            'Goma', 'Igpit', 'Kapatagan', 'Kiagot', 'Lungag', 'Mahayahay', 'Matti',
            'Ruparan', 'San Agustin', 'San Jose', 'San Miguel', 'San Roque',
            'Sinawilan', 'Soong', 'Tiguman', 'Tres de Mayo', 'Zone 1', 'Zone 2', 'Zone 3',
        ];

        foreach ($names as $name) {
            DB::table('barangays')->insertOrIgnore([
                'name' => $name,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}