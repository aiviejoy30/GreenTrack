<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('barangays', function (Blueprint $table) {
            $table->id();
            $table->string('name')->unique();
            $table->timestamps();
        });

        Schema::table('users', function (Blueprint $table) {
            $table->enum('role', ['super_admin', 'admin', 'volunteer'])->default('volunteer');
            $table->enum('status', ['pending', 'active', 'rejected', 'deactivated'])->default('pending');
            $table->string('contact_number', 20)->nullable();
            $table->foreignId('barangay_id')->nullable()->constrained();
            $table->boolean('must_change_password')->default(false);
            $table->foreignId('created_by')->nullable()->constrained('users');
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropConstrainedForeignId('barangay_id');
            $table->dropConstrainedForeignId('created_by');
            $table->dropColumn(['role', 'status', 'contact_number', 'must_change_password']);
        });

        Schema::dropIfExists('barangays');
    }
};