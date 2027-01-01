---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4307c9e51eb15e6905af2a40c034445033bb848ba94dd0aee5c16fb31eed6a19
title: Student Success Hub Summer '22 Release Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/rn_ssh_student_success_hub_release_notes_238.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.rn_ssh_student_success_hub_release_notes_238.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1c4e07ace8e838ea99d53aa2f4d335d047ad5696e512bfde73eccee99edcddd
description: Learn what's in Student Success Hub (version 2.60) in Summer '22.
products:
  - Education
release: "264"
---
# Student Success Hub Summer '22 Release Notes

Learn what's in Student Success Hub (version 2.60) in Summer '22.

- **[Changes](https://help.salesforce.com/s/articleView?id=sfdo.rn_ssh_student_success_hub_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the enhancements in Student Success Hub (version 2.60) in Summer '22.
- **[Issues Closed](https://help.salesforce.com/s/articleView?id=sfdo.rn_ssh_student_success_hub_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the issues that we fixed in Student Success Hub (version 2.60) in Summer '22.
- **[New Metadata](https://help.salesforce.com/s/articleView?id=sfdo.rn_ssh_student_success_hub_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new metadata in Student Success Hub (version 2.60) in Summer '22.

## Changes

Learn about the enhancements in Student Success Hub (version 2.60) in Summer '22.

- **[Student Success Alerts Slack App](https://help.salesforce.com/s/articleView?id=sfdo.rn_ssh_student_success_hub_release_notes_238.htm&release=264.0.0&type=5)**  
    Student Success Alerts (SSA) allows support staff (like faculty members or teaching assistants) to raise concerns about students in Slack. The SSA Slack app is integrated with Student Success Hub. Support staff receive the alert in SSH so they can quickly intervene to help students get back on track.
- **[Appointments Enhancements](https://help.salesforce.com/s/articleView?id=sfdo.rn_ssh_student_success_hub_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the improvements for applicants management in Student Success Hub (version 2.60) in Summer '22.
- **[Tasks Enhancements](https://help.salesforce.com/s/articleView?id=sfdo.rn_ssh_student_success_hub_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the improvements for tasks in Student Success Hub (version 2.60) in Summer '22.
- **[Fixes and Minor Enhancements](https://help.salesforce.com/s/articleView?id=sfdo.rn_ssh_student_success_hub_release_notes_238.htm&release=264.0.0&type=5)**  
    We improved the Flexible snapshot so that inaccessible field labels are not shown.

### Student Success Alerts Slack App

Student Success Alerts (SSA) allows support staff (like faculty members or teaching assistants) to raise concerns about students in Slack. The SSA Slack app is integrated with Student Success Hub. Support staff receive the alert in SSH so they can quickly intervene to help students get back on track.

Learn more about [Set Up Student Success Alerts](https://help.salesforce.com/s/articleview?id=sfdo.ssh_set_up_student_success_alerts.htm) .

### Appointments Enhancements

Learn about the improvements for applicants management in Student Success Hub (version 2.60) in Summer '22.

- Support staff and admins can now sync their Student Success Hub appointments with their work calendars using Salesforce calendar sync tools. Learn more about calendar sync in [Set Up SSH to Sync with Work Calendars](https://help.salesforce.com/s/articleview?id=sfdo.ssh_sync_ssh_appointments_with_work_calendars.htm).
- We've enabled Reports on the Appointment object by default so that new customers don't have to manually enable the Appointments report. Existing customers can select **Allow Reporting** on the appointment to enable reports.
- We improved the functioning of canceled and upcoming group appointments to ensure that the appointments statuses are properly updated. This improvement fixes a [known issue](https://help.salesforce.com/s/articleView?id=sfdo.rn_ssh_student_success_hub_release_notes_238.htm&release=264.0.0&type=5 "Learn what's in Student Success Hub (version 2.60) in Summer '22.").

### Tasks Enhancements

Learn about the improvements for tasks in Student Success Hub (version 2.60) in Summer '22.

- We enhanced the Flexible Snapshot to include success plan tasks in the task count_._
- We improved the Number of Overdue Tasks counter to use the community user's time zone instead of GMT. This keeps the number of overdue tasks in success plans from being inconsistent due to differing time zones.
- We improved the tasks list so that inactive tasks are no longer placed on the tasks list when the success plan template is applied. This improvement fixes a [known issue](https://help.salesforce.com/s/articleView?id=sfdo.rn_ssh_student_success_hub_release_notes_238.htm&release=264.0.0&type=5 "Learn what's in Student Success Hub (version 2.60) in Summer '22.").

### Fixes and Minor Enhancements

We improved the Flexible snapshot so that inaccessible field labels are not shown.

## Issues Closed

Learn about the issues that we fixed in Student Success Hub (version 2.60) in Summer '22.

- [Known Issue:](https://trailblazer.salesforce.com/issues_view?id=a1p4v0000020uw3qae&title=sfdo-advisorlink-appointments-scheduled-from-portal-is-associated-with-closed-advisee-case-record-instead-of-open-one) Student Advisor Link - Appointments Scheduled from portal are associated with closed advisee case record instead of open ones.
- [Known Issue:](https://trailblazer.salesforce.com/issues_view?id=a1p4v0000012xzlqae&title=sfdo-studentsuccesshub-inactive-success-plan-tasks-are-visible-in-the-student-community) Student Success Hub - Inactive Success Plan Tasks are visible in the Student Community.
- [Known Issue:](https://trailblazer.salesforce.com/issues_view?id=a1p4v0000012gfyqa2&title=sfdo-advisorlink-topics-are-not-populating-in-the-new-scheduling-wizard-upon-selecting-the-anyone-on-this-team-option-on-the-assign-tab) Student Advisor Link - Topics are not populating in the new Scheduling Wizard upon selecting the Anyone on this team option on the Assign tab.

## New Metadata

Learn about the new metadata in Student Success Hub (version 2.60) in Summer '22.

- **[Fields](https://help.salesforce.com/s/articleView?id=sfdo.rn_ssh_student_success_hub_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new field metadata in Student Success Hub (version 2.60) in Summer '22.

### Fields

Learn about the new field metadata in Student Success Hub (version 2.60) in Summer '22.

- Custom Settings: Don't include automatic .ICS attachment for organizer