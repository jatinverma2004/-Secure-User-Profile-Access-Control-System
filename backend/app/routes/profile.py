from fastapi import APIRouter, Depends
from app.auth.dependencies import get_current_user
from app.security.encryption import decrypt_data
from app.models import User

router = APIRouter(prefix="/profile", tags=["Profile"])

@router.get("")
def get_profile(current_user: User = Depends(get_current_user)):
    return {
        "id": current_user.id,
        "name": current_user.name,
        "email": current_user.email,
        "aadhaar": decrypt_data(current_user.aadhaar_encrypted),
        "created_at": current_user.created_at
    }
