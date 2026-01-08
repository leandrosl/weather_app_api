<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CityController extends Controller
{
    private $cities = [
        [
            "id" => 1,
            "city" => "São Paulo",
            "state" => "São Paulo",
            "country" => "Brasil",
            "weather_status" => "Sunny",
            "min_temperature" => 14,
            "max_temperature" => 28,
            "wind_chill" => 27,
            "next_days" => [
                "today" => [
                    "rain_chance" => 1,
                    "min_temperature" => 16,
                    "max_temperature" => 26
                ],
            ],
            "air_quality" => 77,
            "uv_level" => "Baixo",
            "humidity" => 60.0,
            "wind_speed" => 5.0,
            "visibility" => 8.2
        ]
    ];

    public function getCityById(int $id)
    {
        return response()->json($this->cities[0]);
    }
}
