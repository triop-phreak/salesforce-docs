---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 541ef1ed15e159f999aa1244c381168f61b8c925722d1e69c8492b38d4a34691
title: Manual Course Waitlist Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_manual_course_waitlist_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_manual_course_waitlist_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 768957b7369b64c9ed8de30a119a64903dbe71c2f9ec4c1b054eff72444dbf80
description: A registrar can manually update the waitlist status of a course offering and add or remove students from a waitlist. Understand how manual actions affect the status of a waitlist and a student's position on it.
products:
  - Education
release: "264"
---
# Manual Course Waitlist Management

A registrar can manually update the waitlist status of a course offering and add or remove students from a waitlist. Understand how manual actions affect the status of a waitlist and a student's position on it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and Education Cloud Advanced Academic Operations for Experience Cloud add-on</td></tr></tbody></table>

A registrar can take these manual actions to manage course waitlists.

Change a Waitlist Status

Changes to a waitlist's status don’t affect the enrollment offers that are already extended to students. As needs change, a registrar can update the status manually. For example, if a waitlist fills up quickly, you can change its status from Open to Processing Only to prevent more students from joining the waitlist.

Add Students to a Waitlist

A registrar can add a student by creating or updating a course offering participant record with a participation status of Waitlisted. When you add a student, populate any course offering participant fields that you’ve configured on the Configure Course Waitlists setup page so that the student’s position on the waitlist can be accurately calculated.

Remove Students from a Waitlist

A registrar can remove a student by deleting the corresponding course offering participant record or changing the record’s participation status to Removed from Waitlist. Because this manual action doesn’t notify the student, we recommend that you configure a flow or other automation that notifies a student when you remove them from a waitlist.

Enroll a Student from the Waitlist

A registrar can enroll a student from a waitlist by changing the student’s course offering participant participation status to Eligible to Enroll from Waitlist. If this course has active enrollment offers to students, increase the course’s enrollment capacity when you manually update a student’s participation status. Alternatively, configure a screen flow to increase the enrollment capacity of a course offering and immediately enroll the student.

Reorder the Waitlist

The Course Offering Participant object doesn’t contain a field that determines a student’s position on a waitlist. The Student Information: Generate Enrollment Offers for Waitlisted Courses flow calculates this value dynamically. To increase or decrease a student’s position, change the fields on a course offering participant record, such as Waitlist Score or Added to Waitlist. However, we don’t recommend that you reorder students’ positions on a waitlist manually.

SEE ALSO:

- [Create a Waitlist for a Course Offering](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_a_course_waitlist.htm&release=264.0.0&type=5 "To create a waitlist for a course offering, assign a waitlist status and set a waitlist capacity.")
- [Configure Course Waitlists](https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_course_waitlists.htm&release=264.0.0&type=5 "Set student enrollment priority and timing, and add prebuilt flows to manage seat availability and enrollment notifications.")