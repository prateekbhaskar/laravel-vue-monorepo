<?php

use Illuminate\Support\Facades\Route;

Route::get('/user', function () {
    return [
        ["id" => 1, "name" => "Prateek"],
        ["id" => 2, "name" => "John"]
    ];
});
