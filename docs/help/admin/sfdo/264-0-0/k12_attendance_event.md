---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9f78840304705421c1218378d2b52cb4e0ac373cd21fa36201cdd6c90ef1fea
title: Attendance Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/k12_attendance_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.k12_attendance_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26e99549138518f6b277bb7393cf7d9afd2f4ca2e59f14b7ce6f76ba215caae8
description: Attendance Event represents information about a student's attendance.
products:
  - Education
release: "264"
---
# Attendance Event

Attendance Event represents information about a student's attendance.

- **[Sample Uses for Attendance Event](https://help.salesforce.com/s/articleView?id=sfdo.k12_attendance_event.htm&release=264.0.0&type=5)**  
    Changes in a student's attendance might indicate that something's going on in their life that could affect their educational success. For example, consistent tardiness or absence is an early warning indicator that a student might need intervention to stay on track to pass a course or graduation. The Attendance Event object can be used to track attendance.
- **[Create an Attendance Event Record](https://help.salesforce.com/s/articleView?id=sfdo.k12_attendance_event.htm&release=264.0.0&type=5)**  
    Create an attendance event record from a student’s contact record.

## Sample Uses for Attendance Event

Changes in a student's attendance might indicate that something's going on in their life that could affect their educational success. For example, consistent tardiness or absence is an early warning indicator that a student might need intervention to stay on track to pass a course or graduation. The Attendance Event object can be used to track attendance.

- University—Track the number of days and reasons that a student's missed a specific course.
- K-12—Track a student's tardiness or absence for a class period or an entire day and the reasons.
- Any educational institution—Determine a student's total participation during a term. Generate reports on the frequency of such events.

## Create an Attendance Event Record

Create an attendance event record from a student’s contact record.

1. From the student’s Contact record, click **New** in the Attendance Events related list.
2. Enter a date for the tardy or absence. Don’t change the Contact name.
3. Fill in optional fields as needed.
4. Click **Save**.