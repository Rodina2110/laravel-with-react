<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Request extends Model
{
    protected $table = 'requests'; // Explicitly setting table name

    protected $fillable = [
        "name",
        "email",
        "phone",
        "description",
        "request",
        "payment_way",
        "state",
        "technician",
        "address",
        "user_id",
        "amount",
        "indv_or_company",
    ];
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
