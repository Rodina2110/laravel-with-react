<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Request as ServiceRequest; // Avoid conflict with Illuminate\Http\Request
use Illuminate\Support\Facades\Auth;

class RequestsController extends Controller
{
    /**
     * Get all requests (Admin only)
     */
    public function index()
    {
        $requests = ServiceRequest::all();

        return response()->json([
            'status' => 'success',
            'data' => $requests
        ]);
    }

    /**
     * Get requests by user ID
     */
    public function getByUserId($user_id)
    {
        $user = Auth::user();

        if (!$user || ($user->id != $user_id && $user->role !== 'admin')) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        $requests = ServiceRequest::where('user_id', $user_id)->get();
        return response()->json($requests);
    }

    /**
     * Store a new request
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'         => 'required|string|max:255',
            'phone'        => 'required|string|max:20',
            'email'        => 'required|email|max:255',
            'address'      => 'required|string|max:255',
            'description'  => 'required|string|max:1000',
            'payment_way'  => 'required|string|max:255',
            'request'      => 'required|string',
            'indv_or_company' => 'required|string',
        ]);

        if (!Auth::check()) {
            return response()->json(['error' => 'Unauthorized - Please login'], 401);
        }

        $validated['user_id'] = Auth::id();
        $technicians = ["John Doe", "Jane Smith", "Mike Johnson"];
        $validated['technician'] = $technicians[array_rand($technicians)];
        $validated['state'] = 'Pending';
        $validated['amount'] = $request->input('amount', 500);

        $helpRequest = ServiceRequest::create($validated);

        if (!$helpRequest) {
            return response()->json(['error' => 'Failed to submit request'], 500);
        }

        return response()->json([
            'message' => 'Help request submitted successfully!',
            'data'    => $helpRequest
        ], 201);
    }

    /**
     * Show a specific request
     */
    public function show($id)
    {
        $request = ServiceRequest::find($id);

        if (!$request) {
            return response()->json(['message' => 'Request not found'], 404);
        }

        return response()->json($request);
    }

    /**
     * Update a request (Admin & Owner only)
     */
    public function update(Request $request, $id)
    {
        $user = Auth::user();
        $serviceRequest = ServiceRequest::find($id);

        if (!$serviceRequest) {
            return response()->json(['message' => 'Request not found'], 404);
        }

        if (!$user || ($user->id !== $serviceRequest->user_id && $user->role !== 'admin')) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        // ✅ Allow updating `state`, `description`, and `amount`
        $serviceRequest->update([
            'state' => $request->input('state', $serviceRequest->state),
            'description' => $request->input('description', $serviceRequest->description),
            'amount' => $request->input('amount', $serviceRequest->amount),
        ]);

        return response()->json([
            'message' => 'Request updated successfully!',
            'data' => $serviceRequest
        ]);
    }
}
