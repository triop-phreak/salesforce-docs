---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6391fbcf061fb4aa6141506feb210a06e500bfcb9a4fe6a1d166649cba64b91e
title: Student Success Hub Release Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/student_success_hub_release_notes_242.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.student_success_hub_release_notes_242.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cc36f48d2857bf2c326f63221ab78558c5f9837a00759ce95ee9efa466ff670
description: Learn what's in Student Success Hub (version 2.63) in Spring '23.
products:
  - Education
release: "264"
---
# Student Success Hub Release Notes

Learn what's in Student Success Hub (version 2.63) in Spring '23.

- **[Critical Changes](https://help.salesforce.com/s/articleView?id=sfdo.student_success_hub_release_notes_242.htm&release=264.0.0&type=5)**  
    Beginning March 14, 2023, Student Success Hub customers will receive license entitlements to the features of the new Education Cloud product in their Salesforce org. You can't use Education Cloud alongside Student Success Hub in your org, but Education Cloud includes some capabilities that work with Student Success Hub, such as OmniStudio, Business Rules Engine, and more. Do not enable the new Education Cloud data model or Person Accounts in a production instance that has Student Success Hub implemented. This is not a supported configuration and might cause undesired behavior in your instance. Check with your Salesforce admin for more information.

## Critical Changes

Beginning March 14, 2023, Student Success Hub customers will receive license entitlements to the features of the new Education Cloud product in their Salesforce org. You can't use Education Cloud alongside Student Success Hub in your org, but Education Cloud includes some capabilities that work with Student Success Hub, such as OmniStudio, Business Rules Engine, and more. Do not enable the new Education Cloud data model or Person Accounts in a production instance that has Student Success Hub implemented. This is not a supported configuration and might cause undesired behavior in your instance. Check with your Salesforce admin for more information.

See [Education Cloud Release Notes](https://help.salesforce.com/s/articleView?id=sfdo.education_cloud_release_notes_242.htm&release=264.0.0&type=5 "Spring ‘23 brings you the next-generation CRM for education. Education Cloud draws on the power of Salesforce to connect insights across recruitment, admissions, and student success for a unified view of every learner's journey. A single source of truth creates a complete student profile, so your institution can offer personalized experiences that translate into successful lifetime learners—from prospective student to engaged alum. With Salesforce at the center of your institution's information technology solution, important tasks can be completed in less time, at scale, and in collaboration between departments. Create an Experience Cloud site to be your institution's learner portal where students start their higher education journey. From this site, prospective students can request information, schedule appointments, and apply to your institution. After a student submits their application, your admissions staff can verify, review, and decide on the application in the individual application record.").

## Changes

Review the fixes and minor enhancements in Student Success Hub (version 2.63) in Spring '23.

- The Scheduling Wizard has been updated to address alignment issues in the Recent tab.
- We fixed a bug that caused group appointments to show the wrong appointment statuses for attendees.
- We fixed a bug that caused a new appointment to be created when rescheduling an appointment in the student community.
- We fixed a bug that prevented the Walk-In Appointment Event Type from being included in Walk-In Details.
- We fixed a bug that caused the unexpected error message "Cannot add property index, object is not extensible" when creating a case from an alert.