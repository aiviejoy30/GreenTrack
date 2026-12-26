<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class EnsureRole
{
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();

        if ($user->status !== 'active') {
            Auth::logout();
            $request->session()->invalidate();

            return redirect('/login');
        }

        if ($user->must_change_password) {
            return redirect('/change-password');
        }

        abort_unless(in_array($user->role, $roles, true), 403);

        return $next($request);
    }
}