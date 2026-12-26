<?php

namespace App\Http\Controllers\SuperAdmin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminAccountController extends Controller
{
    public function index(Request $request): Response
    {
        return Inertia::render('SuperAdmin/Admins', [
            'user' => $request->user()->only('name', 'role'),
            'admins' => User::where('role', 'admin')->orderBy('name')
                ->get(['id', 'name', 'email', 'status']),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->merge(['email' => strtolower(trim((string) $request->email))]);

        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8'],
        ]);

        (new User)->forceFill($data + [
            'role' => 'admin',
            'status' => 'active',
            'must_change_password' => true,
            'created_by' => $request->user()->id,
        ])->save();

        return back();
    }

    public function toggle(User $admin): RedirectResponse
    {
        abort_unless($admin->role === 'admin', 404);

        $admin->forceFill([
            'status' => $admin->status === 'active' ? 'deactivated' : 'active',
        ])->save();

        return back();
    }
}