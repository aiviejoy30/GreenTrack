<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class RegisterController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('Auth/Register', [
            'barangays' => DB::table('barangays')->orderBy('name')->get(['id', 'name']),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->merge(['email' => strtolower((string) $request->email)]);

        $data = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'contact_number' => ['required', 'regex:/^09\d{9}$/'],
            'barangay_id' => ['required', 'integer', 'exists:barangays,id'],
            'password' => ['required', 'string', 'min:8', 'confirmed'],
        ], [
            'contact_number.regex' => 'Use the format 09XXXXXXXXX.',
        ]);

        // The database sets role = volunteer and status = pending
        User::create($data);

        return redirect('/login')->with('status', 'Registration sent. Please wait for Admin approval.');
    }
}