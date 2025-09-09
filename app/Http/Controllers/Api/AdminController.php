<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class AdminController extends Controller
{
    public function index(): JsonResponse
    {
        $admins = DB::table('admins')->get();
        return response()->json(['success' => true, 'data' => $admins]);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'admin_id' => 'required|string|max:255',
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string|max:500',
            'role' => 'nullable|string|max:255',
        ]);

        $id = DB::table('admins')->insertGetId([
            'admin_id' => $request->input('admin_id'),
            'first_name' => $request->input('first_name'),
            'last_name' => $request->input('last_name'),
            'email' => $request->input('email'),
            'phone' => $request->input('phone'),
            'address' => $request->input('address'),
            'role' => $request->input('role'),
            'created_at' => now(),
            'updated_at' => now(),
        ]);

        $admin = DB::table('admins')->where('id', $id)->first();
        return response()->json(['success' => true, 'data' => $admin, 'message' => 'Admin created successfully'], 201);
    }

    public function show(string $id): JsonResponse
    {
        $admin = DB::table('admins')->where('id', $id)->first();
        if (!$admin) {
            return response()->json(['success' => false, 'message' => 'Admin not found'], 404);
        }
        return response()->json(['success' => true, 'data' => $admin]);
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $admin = DB::table('admins')->where('id', $id)->first();
        if (!$admin) {
            return response()->json(['success' => false, 'message' => 'Admin not found'], 404);
        }

        $request->validate([
            'admin_id' => 'sometimes|required|string|max:255',
            'first_name' => 'sometimes|required|string|max:255',
            'last_name' => 'sometimes|required|string|max:255',
            'email' => 'sometimes|required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string|max:500',
            'role' => 'nullable|string|max:255',
        ]);

        DB::table('admins')->where('id', $id)->update([
            'admin_id' => $request->input('admin_id', $admin->admin_id),
            'first_name' => $request->input('first_name', $admin->first_name),
            'last_name' => $request->input('last_name', $admin->last_name),
            'email' => $request->input('email', $admin->email),
            'phone' => $request->input('phone', $admin->phone),
            'address' => $request->input('address', $admin->address),
            'role' => $request->input('role', $admin->role),
            'updated_at' => now(),
        ]);

        $updated = DB::table('admins')->where('id', $id)->first();
        return response()->json(['success' => true, 'data' => $updated, 'message' => 'Admin updated successfully']);
    }

    public function destroy(string $id): JsonResponse
    {
        $admin = DB::table('admins')->where('id', $id)->first();
        if (!$admin) {
            return response()->json(['success' => false, 'message' => 'Admin not found'], 404);
        }

        DB::table('admins')->where('id', $id)->delete();
        return response()->json(['success' => true, 'message' => 'Admin deleted successfully']);
    }
}


