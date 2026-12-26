<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $user = $request->user();
        $stats = [];

        if ($user->role !== 'volunteer') {
            $count = fn (string $role, string $status) => User::where('role', $role)->where('status', $status)->count();

            $stats = [
                'Active Admins' => $count('admin', 'active'),
                'Active Volunteers' => $count('volunteer', 'active'),
                'Pending Volunteers' => $count('volunteer', 'pending'),
            ];
        }

        $page = match ($user->role) {
            'super_admin' => 'SuperAdmin/Dashboard',
            'admin' => 'Admin/Dashboard',
            default => 'Volunteer/Dashboard',
        };

        return Inertia::render($page, [
            'user' => $user->only('name', 'role'),
            'stats' => $stats,
        ]);
    }
}