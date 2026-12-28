from datetime import date, datetime
from decimal import Decimal

from pydantic import (
    BaseModel,
    ConfigDict,
    EmailStr,
    Field
)

from app.schemas.department import DepartmentResponse


class EmployeeBase(BaseModel):

    name: str = Field(
        min_length=2,
        max_length=100
    )

    email: EmailStr = Field(
        max_length=255
    )

    job_title: str = Field(
        min_length=2,
        max_length=100
    )

    salary: Decimal = Field(
        gt=0,
        max_digits=12,
        decimal_places=2
    )

    department_id: int = Field(gt=0)

    joining_date: date


class EmployeeCreate(EmployeeBase):
    pass


class EmployeeUpdate(EmployeeBase):
    pass


class EmployeeResponse(EmployeeBase):

    id: int

    created_at: datetime

    department: DepartmentResponse

    model_config = ConfigDict(
        from_attributes=True
    )