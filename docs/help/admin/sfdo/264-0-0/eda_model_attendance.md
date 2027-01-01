---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b958f05d7734ceddba6f6fc2e944dd8ae1bc739adba4b5ccf0d35307e53bff9
title: Model Attendance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_model_attendance.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_model_attendance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99359ebd9de1af298dc91fac462ac2e0f0f6228cd6f2c11de2f8b5974168a951
description: Track student attendance and participation with the Attendance Event object.
products:
  - Education
release: "264"
---
# Model Attendance

Track student attendance and participation with the Attendance Event object.

- **[Model Attendance](https://help.salesforce.com/s/articleView?id=sfdo.eda_model_attendance.htm&release=264.0.0&type=5)**  
    For attendance management, the Attendance Event object helps you track students' tardiness or absences, reasons for missed attendance, and total participation during a Term.

## Model Attendance

For attendance management, the Attendance Event object helps you track students' tardiness or absences, reasons for missed attendance, and total participation during a Term.

An Attendance Event record is always related to a Contact and always specifies a date. Other details, such as whether the missed attendance is for a specific Course Connection, and whether the missed attendance is unexcused, are optional. If your institution tracks tardiness or partial-day absences, you can also track arrival, departure, and return times.

Let's see how a set of Attendance Event records could look for a sample Contact. Clare Karombo is a senior at Daisy Bates Academy, where all seniors participate in a project-based seminar called Senior Integrated Learning. A Course Connection record, CC-0048, represents Clare's involvement in the class. The instructor tracks attendance at the weekly check-ins. So far this term, Clare has accrued a few excused absences.

**Attendance Event records**

     
| Attendance Event Name | Course Connection | Unexcused | Date | Reason | Description |
| --- | --- | --- | --- | --- | --- |
| AE-0128 | CC-0048 | ▢ | 10/10/19 | Family | Bereavement for grandparent. |
| AE-0992 | CC-0048 | ▢ | 12/5/19 | Other | Badminton travel tournament. |
| AE-1067 | CC-0048 | ▢ | 12/12/19 | Medical | Urgent doctor's visit. |

Absences are sometimes a sign that something's going on in a student's life that warrants a closer look. But in Clare's case, her teacher sees that she's otherwise punctual, present, and highly engaged in her community oral history project. Clare is on track for graduation, and her Attendance Event data doesn't signal a cause for concern.