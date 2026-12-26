cmake_minimum_required(VERSION 3.20)

project(GeoVisionEngine
    VERSION 0.1.0
    DESCRIPTION "Core C++ engine for GeoVision AI"
    LANGUAGES CXX
)

add_executable(geovision_engine
    src/main.cpp
)

target_compile_features(geovision_engine PRIVATE cxx_std_17)

if(MSVC)
    target_compile_options(geovision_engine PRIVATE /W4 /permissive-)
else()
    target_compile_options(geovision_engine PRIVATE -Wall -Wextra -Wpedantic)
endif()
