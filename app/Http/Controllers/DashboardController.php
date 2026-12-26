<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $user = $request->user();
        $stats = [];

        if ($user->role !== 'volunteer') {
            $stats = [
                'Active Admins' => User::where('role', 'admin')->where('status', 'active')->count(),
                'Active Volunteers' => User::where('role', 'volunteer')->where('status', 'active')->count(),
                'Pending Volunteers' => User::where('role', 'volunteer')->where('status', 'pending')->count(),
                'Tree Species' => Schema::hasTable('tree_species') ? DB::table('tree_species')->count() : 0,
            ];
        }

        return Inertia::render('Dashboard', [
            'user' => $user->only('name', 'role'),
            'stats' => $stats,
        ]);
    }
}