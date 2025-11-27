<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('requests', function (Blueprint $table){
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string("name");
            $table->string("phone");
            $table->string("email");
            $table->string("address");
            $table->text("description");
            $table->text("indv_or_company");
            $table->string("request");
            $table->string("state")->default("pending");
            $table->string("technician");
            $table->string("payment_way");
            $table->integer("amount")->default(500);
            $table->timestamps();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
