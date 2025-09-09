<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Faculty;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class FacultyController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        $faculties = Faculty::all();
        return response()->json([
            'success' => true,
            'data' => $faculties
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'faculty_id' => 'required|string|max:255',
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'department' => 'required|string|max:255',
            'phone' => 'nullable|string|max:20',
            'office_location' => 'nullable|string|max:255',
        ]);

        $faculty = Faculty::create($request->all());

        return response()->json([
            'success' => true,
            'data' => $faculty,
            'message' => 'Faculty created successfully'
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id): JsonResponse
    {
        $faculty = Faculty::find($id);
        
        if (!$faculty) {
            return response()->json([
                'success' => false,
                'message' => 'Faculty not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $faculty
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id): JsonResponse
    {
        $faculty = Faculty::find($id);
        
        if (!$faculty) {
            return response()->json([
                'success' => false,
                'message' => 'Faculty not found'
            ], 404);
        }

        $request->validate([
            'faculty_id' => 'sometimes|required|string|max:255',
            'first_name' => 'sometimes|required|string|max:255',
            'last_name' => 'sometimes|required|string|max:255',
            'email' => 'sometimes|required|email|max:255',
            'department' => 'sometimes|required|string|max:255',
            'phone' => 'nullable|string|max:20',
            'office_location' => 'nullable|string|max:255',
        ]);

        $faculty->update($request->all());

        return response()->json([
            'success' => true,
            'data' => $faculty,
            'message' => 'Faculty updated successfully'
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id): JsonResponse
    {
        $faculty = Faculty::find($id);
        
        if (!$faculty) {
            return response()->json([
                'success' => false,
                'message' => 'Faculty not found'
            ], 404);
        }

        $faculty->delete();

        return response()->json([
            'success' => true,
            'message' => 'Faculty deleted successfully'
        ]);
    }
}
