from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import os
from typing import List, Dict

app = FastAPI()

# Example data (Ideally should be fetched from a database)
color_combinations_data = {
    'Living Room': [
        {"id": 1, "name": "Ocean Breeze", "colors": ["#B3E5FC", "#0277BD"]},
        {"id": 2, "name": "Sunny Delight", "colors": ["#FFF59D", "#FF6F00"]}
    ],
    'Bedroom': [],  # Add more combinations as needed
    'Kitchen': [],
    'Bathroom': []
}

# In-memory storage for favorites (use a database for production)
favorites = []

class ColorCombination(BaseModel):
    combinationId: int

class FavoriteColorCombination(BaseModel):
    id: int
    name: str
    colors: List[str]

@app.get('/api/color-combinations', response_model=List[Dict[str, List[str]]])
async def get_color_combinations(roomType: str):
    combinations = color_combinations_data.get(roomType)
    if combinations is None:
        raise HTTPException(status_code=400, detail="Room type not found")
    return combinations

@app.post('/api/favorites', response_model=Dict[str, bool])
async def add_favorite(combination: ColorCombination):
    # Check if combination exists
    for item in color_combinations_data.values():
        if any(c["id"] == combination.combinationId for c in item):
            favorites.append(combination.combinationId)
            return {"success": True}
    raise HTTPException(status_code=404, detail="Combination not found")

@app.get('/api/favorites', response_model=List[FavoriteColorCombination])
async def get_favorites():
    stored_favorites = []
    for combo_id in favorites:
        for item in color_combinations_data.values():
            for combination in item:
                if combination['id'] == combo_id:
                    stored_favorites.append(combination)
                    break
    return stored_favorites
