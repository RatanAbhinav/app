from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from datetime import date
from .. import models, schemas
from ..database import get_db

router = APIRouter(prefix="/attendance", tags=["Attendance"])


@router.post("/", response_model=schemas.AttendanceResponse, status_code=status.HTTP_201_CREATED)
def mark_attendance(attendance: schemas.AttendanceCreate, db: Session = Depends(get_db)):

    employee = db.query(models.Employee).filter(
        models.Employee.id == attendance.employee_id
    ).first()

    if not employee:
        raise HTTPException(status_code=404, detail="Employee not found")

    if attendance.status not in ["Present", "Absent"]:
        raise HTTPException(status_code=400, detail="Status must be Present or Absent")

    new_record = models.Attendance(**attendance.dict())

    db.add(new_record)

    try:
        db.commit()
        db.refresh(new_record)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Attendance already marked for this employee on this date"
        )

    return new_record


@router.get("/{employee_id}", response_model=list[schemas.AttendanceResponse])
def get_attendance_by_employee(employee_id: int, db: Session = Depends(get_db)):
    return db.query(models.Attendance).filter(
        models.Attendance.employee_id == employee_id
    ).all()


@router.get("/", response_model=list[schemas.AttendanceResponse])
def filter_attendance_by_date(
    date_filter: date = Query(...),
    db: Session = Depends(get_db)
):
    return db.query(models.Attendance).filter(
        models.Attendance.date == date_filter
    ).all()