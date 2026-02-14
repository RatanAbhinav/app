from pydantic import BaseModel, EmailStr, Field
from datetime import date
from typing import List

# -------- Employee --------

class EmployeeCreate(BaseModel):
    employee_id: str = Field(..., min_length=1)
    full_name: str = Field(..., min_length=1)
    email: EmailStr
    department: str = Field(..., min_length=1)

class EmployeeResponse(BaseModel):
    id: int
    employee_id: str
    full_name: str
    email: str
    department: str

    class Config:
        orm_mode = True


# -------- Attendance --------

class AttendanceCreate(BaseModel):
    employee_id: int
    date: date
    status: str

class AttendanceResponse(BaseModel):
    id: int
    employee_id: int
    date: date
    status: str

    class Config:
        orm_mode = True