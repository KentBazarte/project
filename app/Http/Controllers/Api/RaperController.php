<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Raper;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class RaperController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        $rapers = Raper::all();
        return response()->json([
            'success' => true,
            'data' => $rapers
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'raper_id' => 'required|string|max:255',
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string|max:500',
            'specialization' => 'nullable|string|max:255',
        ]);

        $raper = Raper::create($request->all());

        return response()->json([
            'success' => true,
            'data' => $raper,
            'message' => 'Raper created successfully'
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id): JsonResponse
    {
        $raper = Raper::find($id);
        
        if (!$raper) {
            return response()->json([
                'success' => false,
                'message' => 'Raper not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $raper
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id): JsonResponse
    {
        $raper = Raper::find($id);
        
        if (!$raper) {
            return response()->json([
                'success' => false,
                'message' => 'Raper not found'
            ], 404);
        }

        $request->validate([
            'raper_id' => 'sometimes|required|string|max:255',
            'first_name' => 'sometimes|required|string|max:255',
            'last_name' => 'sometimes|required|string|max:255',
            'email' => 'sometimes|required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string|max:500',
            'specialization' => 'nullable|string|max:255',
        ]);

        $raper->update($request->all());

        return response()->json([
            'success' => true,
            'data' => $raper,
            'message' => 'Raper updated successfully'
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id): JsonResponse
    {
        $raper = Raper::find($id);
        
        if (!$raper) {
            return response()->json([
                'success' => false,
                'message' => 'Raper not found'
            ], 404);
        }

        $raper->delete();

        return response()->json([
            'success' => true,
            'message' => 'Raper deleted successfully'
        ]);
    }
}
