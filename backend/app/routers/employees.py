from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    Response,
    status
)

from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload
from sqlalchemy.exc import IntegrityError

from app.database import get_db
from app.models.employee import Employee
from app.models.department import Department

from app.schemas.employee import (
    EmployeeCreate,
    EmployeeUpdate,
    EmployeeResponse
)


router = APIRouter(
    prefix="/employees",
    tags=["Employees"]
)


# Helper: Check if department exists

def validate_department(department_id: int, db: Session):

    department = db.get(Department, department_id)

    if department is None:

        raise HTTPException(
            status_code=404,
            detail="Department not found"
        )


# Helper: Get employee or raise error

def get_employee_or_404(employee_id: int, db: Session):

    employee = db.get(Employee, employee_id)

    if employee is None:

        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    return employee


# CREATE employee

@router.post(
    "",
    response_model=EmployeeResponse,
    status_code=status.HTTP_201_CREATED
)
def create_employee(
    employee: EmployeeCreate,
    db: Session = Depends(get_db)
):

    validate_department(employee.department_id, db)

    new_employee = Employee(
        **employee.model_dump()
    )

    db.add(new_employee)

    try:

        db.commit()

    except IntegrityError:

        db.rollback()

        raise HTTPException(
            status_code=409,
            detail="Employee could not be created. Check for duplicate email or invalid department."
        )

    db.refresh(new_employee)

    return new_employee


# READ all employees

@router.get(
    "",
    response_model=list[EmployeeResponse]
)
def get_employees(
    db: Session = Depends(get_db)
):

    statement = (
        select(Employee)
        .options(joinedload(Employee.department))
        .order_by(Employee.id)
    )

    employees = db.scalars(statement).all()

    return employees


# READ single employee

@router.get(
    "/{employee_id}",
    response_model=EmployeeResponse
)
def get_employee(
    employee_id: int,
    db: Session = Depends(get_db)
):

    return get_employee_or_404(employee_id, db)


# UPDATE employee

@router.put(
    "/{employee_id}",
    response_model=EmployeeResponse
)
def update_employee(
    employee_id: int,
    employee_data: EmployeeUpdate,
    db: Session = Depends(get_db)
):

    employee = get_employee_or_404(employee_id, db)

    validate_department(
        employee_data.department_id,
        db
    )

    for key, value in employee_data.model_dump().items():

        setattr(employee, key, value)

    try:

        db.commit()

    except IntegrityError:

        db.rollback()

        raise HTTPException(
            status_code=409,
            detail="Employee update conflicts with existing data"
        )

    db.refresh(employee)

    return employee


# DELETE employee

@router.delete(
    "/{employee_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def delete_employee(
    employee_id: int,
    db: Session = Depends(get_db)
):

    employee = get_employee_or_404(employee_id, db)

    db.delete(employee)

    db.commit()

    return Response(
        status_code=status.HTTP_204_NO_CONTENT
    )