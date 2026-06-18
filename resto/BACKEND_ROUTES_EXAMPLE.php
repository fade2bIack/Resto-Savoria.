<?php
/**
 * SAVORIA - Backend Routes Example
 * 
 * File ini adalah contoh struktur routes yang diperlukan di Laravel backend
 * Simpan di: routes/api.php
 * 
 * Setup:
 * 1. composer require laravel/sanctum
 * 2. php artisan sanctum:install
 * 3. Copy kode ini ke routes/api.php
 * 4. Update migrations & models sesuai kebutuhan
 */

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\MenuController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\UserController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// ==========================================
// PUBLIC ROUTES (Tidak perlu authentication)
// ==========================================

Route::group(['prefix' => 'auth'], function () {
    // User Registration
    Route::post('/register', [AuthController::class, 'register']);
    
    // User Login (Unified untuk semua role)
    Route::post('/login', [AuthController::class, 'login']);
    
    // Forgot Password
    Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
    
    // Reset Password
    Route::post('/reset-password', [AuthController::class, 'resetPassword']);
});

// Get All Menus (Public)
Route::get('/menus', [MenuController::class, 'index']);

// Get Single Menu (Public)
Route::get('/menus/{id}', [MenuController::class, 'show']);

// Get Menus by Category (Public)
Route::get('/menus/category/{category}', [MenuController::class, 'byCategory']);

// ==========================================
// PROTECTED ROUTES (Memerlukan authentication)
// ==========================================

Route::middleware('auth:sanctum')->group(function () {
    
    // ==========================================
    // AUTH ENDPOINTS
    // ==========================================
    
    // Logout
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    
    // Get Current User Info
    Route::get('/auth/me', [AuthController::class, 'me']);
    
    // Update Profile
    Route::put('/auth/profile', [AuthController::class, 'updateProfile']);
    
    // Change Password
    Route::post('/auth/change-password', [AuthController::class, 'changePassword']);
    
    // ==========================================
    // BOOKING ENDPOINTS (Untuk User & Kasir)
    // ==========================================
    
    // Create Booking (User)
    Route::post('/bookings', [BookingController::class, 'store']);
    
    // Get User's Bookings
    Route::get('/bookings', [BookingController::class, 'userBookings']);
    
    // Get Single Booking
    Route::get('/bookings/{id}', [BookingController::class, 'show']);
    
    // Update Booking
    Route::put('/bookings/{id}', [BookingController::class, 'update']);
    
    // Cancel Booking
    Route::delete('/bookings/{id}', [BookingController::class, 'cancel']);
    
    // ==========================================
    // ADMIN ONLY ROUTES
    // ==========================================
    
    Route::middleware('role:admin')->group(function () {
        
        // Menu Management
        Route::post('/menus', [MenuController::class, 'store']);
        Route::put('/menus/{id}', [MenuController::class, 'update']);
        Route::delete('/menus/{id}', [MenuController::class, 'destroy']);
        Route::post('/menus/{id}/upload-image', [MenuController::class, 'uploadImage']);
        
        // All Bookings Management
        Route::get('/admin/bookings', [BookingController::class, 'allBookings']);
        Route::put('/admin/bookings/{id}/status', [BookingController::class, 'updateStatus']);
        Route::delete('/admin/bookings/{id}', [BookingController::class, 'destroy']);
        
        // User Management
        Route::get('/admin/users', [UserController::class, 'index']);
        Route::get('/admin/users/{id}', [UserController::class, 'show']);
        Route::put('/admin/users/{id}', [UserController::class, 'update']);
        Route::delete('/admin/users/{id}', [UserController::class, 'destroy']);
        
        // Dashboard Stats
        Route::get('/admin/dashboard/stats', [AdminController::class, 'stats']);
        Route::get('/admin/dashboard/revenue', [AdminController::class, 'revenue']);
    });
    
    // ==========================================
    // CASHIER ONLY ROUTES
    // ==========================================
    
    Route::middleware('role:cashier')->group(function () {
        
        // View All Bookings (untuk POS)
        Route::get('/cashier/bookings', [BookingController::class, 'allBookings']);
        
        // Update Booking Status
        Route::put('/cashier/bookings/{id}/status', [BookingController::class, 'updateStatus']);
        
        // Get Today's Bookings
        Route::get('/cashier/bookings/today', [BookingController::class, 'todayBookings']);
    });
});

/**
 * EXPECTED REQUEST/RESPONSE FORMAT
 * ==========================================
 * 
 * 1. REGISTER
 * POST /api/auth/register
 * 
 * Request:
 * {
 *   "name": "Budi Santoso",
 *   "phone": "081234567890",
 *   "email": "budi@example.com",
 *   "password": "password123",
 *   "password_confirmation": "password123",
 *   "role": "user"
 * }
 * 
 * Response (201):
 * {
 *   "message": "User registered successfully",
 *   "token": "token_here",
 *   "user": {
 *     "id": 1,
 *     "name": "Budi Santoso",
 *     "email": "budi@example.com",
 *     "role": "user"
 *   }
 * }
 * 
 * ==========================================
 * 
 * 2. LOGIN
 * POST /api/auth/login
 * 
 * Request:
 * {
 *   "email": "budi@example.com",
 *   "password": "password123",
 *   "role": "user"
 * }
 * 
 * Response (200):
 * {
 *   "message": "Login successful",
 *   "token": "token_here",
 *   "user": {
 *     "id": 1,
 *     "name": "Budi Santoso",
 *     "email": "budi@example.com",
 *     "role": "user"
 *   }
 * }
 * 
 * ==========================================
 * 
 * 3. CREATE BOOKING
 * POST /api/bookings
 * Header: Authorization: Bearer {token}
 * 
 * Request:
 * {
 *   "name": "Budi Santoso",
 *   "email": "budi@example.com",
 *   "phone": "081234567890",
 *   "guest_count": 4,
 *   "date": "2026-06-25",
 *   "time": "19:00",
 *   "table_preference": "window",
 *   "occasion": "birthday",
 *   "notes": "Alergi seafood"
 * }
 * 
 * Response (201):
 * {
 *   "message": "Booking created successfully",
 *   "booking": {
 *     "id": 1,
 *     "user_id": 1,
 *     "booking_code": "BK20260625001",
 *     "date": "2026-06-25",
 *     "time": "19:00",
 *     "guest_count": 4,
 *     "status": "pending",
 *     "created_at": "2026-06-18T10:30:00Z"
 *   }
 * }
 * 
 * ==========================================
 * 
 * 4. GET ALL MENUS
 * GET /api/menus
 * 
 * Response (200):
 * {
 *   "menus": [
 *     {
 *       "id": 1,
 *       "name": "Iga Bakar Madu",
 *       "description": "Iga sapi pilihan dibakar dengan lumuran madu murni",
 *       "price": 85000,
 *       "category": "main_course",
 *       "image": "url_to_image",
 *       "available": true
 *     }
 *   ]
 * }
 */

?>

<?php
/**
 * CONTOH MIGRATION & MODEL STRUCTURE
 * ==========================================
 */

// CREATE TABLE: users
/*
Schema::create('users', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->string('email')->unique();
    $table->string('phone')->nullable();
    $table->enum('role', ['user', 'cashier', 'admin'])->default('user');
    $table->timestamp('email_verified_at')->nullable();
    $table->string('password');
    $table->rememberToken();
    $table->timestamps();
});
*/

// CREATE TABLE: menus
/*
Schema::create('menus', function (Blueprint $table) {
    $table->id();
    $table->string('name');
    $table->string('slug')->unique();
    $table->text('description');
    $table->decimal('price', 10, 2);
    $table->string('category');
    $table->string('image')->nullable();
    $table->boolean('available')->default(true);
    $table->timestamps();
});
*/

// CREATE TABLE: bookings
/*
Schema::create('bookings', function (Blueprint $table) {
    $table->id();
    $table->foreignId('user_id')->constrained();
    $table->string('booking_code')->unique();
    $table->date('date');
    $table->time('time');
    $table->integer('guest_count');
    $table->string('table_preference')->nullable();
    $table->string('occasion')->nullable();
    $table->text('notes')->nullable();
    $table->enum('status', ['pending', 'confirmed', 'checked_in', 'completed', 'cancelled'])->default('pending');
    $table->timestamps();
});
*/

?>

<?php
/**
 * CONTOH MIDDLEWARE (Role Check)
 * Simpan di: app/Http/Middleware/CheckRole.php
 */

/*
namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class CheckRole
{
    public function handle(Request $request, Closure $next, ...$roles)
    {
        $user = $request->user();
        
        if (!$user || !in_array($user->role, $roles)) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }
        
        return $next($request);
    }
}

// Di kernel.php, register middleware:
// protected $routeMiddleware = [
//     ...
//     'role' => \App\Http\Middleware\CheckRole::class,
// ];
*/

?>

<?php
/**
 * CORS CONFIGURATION
 * Update config/cors.php untuk allow frontend:
 */

/*
'allowed_origins' => ['http://localhost:3000', 'http://localhost:8000'],
'allowed_methods' => ['*'],
'allowed_headers' => ['*'],
'exposed_headers' => [],
'max_age' => 0,
'supports_credentials' => true,
*/

?>
