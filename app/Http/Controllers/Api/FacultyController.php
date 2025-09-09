<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class FacultyController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        $faculties = DB::table('faculties')->get();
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

        $id = DB::table('faculties')->insertGetId([
            'faculty_id' => $request->input('faculty_id'),
            'first_name' => $request->input('first_name'),
            'last_name' => $request->input('last_name'),
            'email' => $request->input('email'),
            'department' => $request->input('department'),
            'phone' => $request->input('phone'),
            'office_location' => $request->input('office_location'),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $faculty = DB::table('faculties')->where('id', $id)->first();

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
        $faculty = DB::table('faculties')->where('id', $id)->first();
        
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
        $faculty = DB::table('faculties')->where('id', $id)->first();
        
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

        DB::table('faculties')->where('id', $id)->update([
            'faculty_id' => $request->input('faculty_id', $faculty->faculty_id),
            'first_name' => $request->input('first_name', $faculty->first_name),
            'last_name' => $request->input('last_name', $faculty->last_name),
            'email' => $request->input('email', $faculty->email),
            'department' => $request->input('department', $faculty->department),
            'phone' => $request->input('phone', $faculty->phone),
            'office_location' => $request->input('office_location', $faculty->office_location),
            'updated_at' => now(),
        ]);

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
        $faculty = DB::table('faculties')->where('id', $id)->first();
        
        if (!$faculty) {
            return response()->json([
                'success' => false,
                'message' => 'Faculty not found'
            ], 404);
        }

        DB::table('faculties')->where('id', $id)->delete();

        return response()->json([
            'success' => true,
            'message' => 'Faculty deleted successfully'
        ]);
    }
}
