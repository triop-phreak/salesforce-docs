---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c44b11133b4aff0e582fd1102f2b1ed5c221d2e68188610e686baeb5d9450492
title: "Nonprofit Program Management Example: Youth Job Readiness Program"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npc_pm_example_1_manage_a_youth_job_readiness_program.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npc_pm_example_1_manage_a_youth_job_readiness_program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32e10e599f1017e719ba4e8d0f188d693d5090776db3be0a1c0fd2cf7441383d
description: Consider an example nonprofit that runs a job readiness program for young people to enhance their employment skills and make them career-ready.
products:
  - Nonprofit
release: "264"
---
# Nonprofit Program Management Example: Youth Job Readiness Program

Consider an example nonprofit that runs a job readiness program for young people to  enhance their employment skills and make them career-ready.

## The Benefit Model

The program is designed for those people who want to enhance their employment skills in a survey. The benefits are a series of classes, workshops, and coaching sessions.

  
| Benefit | When | Duration |
| --- | --- | --- |
| Confidence building session | Weekly - Monday | 5 hours |
| Resume writing workshop | Weekly - Friday | 8 hours |
| Interviewing skills session | Weekly - Monday, Wednesday, Friday | 4 hours |
| English language coaching | Daily - All weekdays | 5 hours |
| MS Word hands-on training | Daily - All weekdays | 5 hours |

## Translation of the Program and Benefit Model to Salesforce Objects

Program

Create a program named Job Readiness. Enter Program for individuals to enhance their skills and apply for jobs as the summary, and set the program as active.

Goal Definitions

Create a hierarchy of goal definitions that demonstrate readiness for applying for jobs, interviewing, and getting hired.

For the first goal definition, select Top Goal as the type. Name it Hired for Job, and enter Secure employment within three months as the description.

Create two other goal definitions, Verbal and Written Communication Improvement and Technical Proficiency Improvement, both with Intermediate Goal as the type.

Benefit, Benefit Type, and Unit of Measure

To track these coaching or hands-on training benefits against similar benefits of other programs, create two benefit types named Coaching and Hands-On Training. For both benefit types, select **Program Management** as the process type and **Service** as the type. Create a unit of measure named Hours.

Create benefit records for each class, workshop, and coaching session that make up the program and set each benefit as active.

Participants and Program Cohort Members

To select the individuals to be enrolled in the program, click **Add Participants** on the program.

The Job Readiness program is run several times a year. Make sure that individuals in this group don’t slip through the cracks by creating a program cohort and adding them as program cohort members.

Benefit Schedules, Benefit Sessions, and Participants

On each benefit record, create a benefit schedule according to the recurring schedule. For example, for the resume writing workshop, create a benefit schedule that recurs every Friday and set the quantity to 8 because each workshop is eight hours long.

When you add participants to each benefit schedule, Salesforce creates benefit assignments, benefit schedule assignments, and disbursements for each participant. The benefit disbursement reflects the benefit quantity from the associated benefit schedule and Salesforce sets the status as Enrolled for each participant.

Care Plan Template

Create a care plan template named Ready for Job Hunting. Use the Care Plan Template Benefit and Care Plan Template Goal related lists to add your job readiness benefits and goals to the template. Then, assign this care plan to the program participants.

Benefit Disbursements

Track the attendance for each session on the Attendance tab on the benefit session. Starting with the first resume writing workshop, edit the listview on the Attendance tab to update the status to Completed, Excused, or Absent. For a person who was excused or didn't attend, update the disbursed quantity to 0, because that individual didn't receive any of the eight hours of that day's benefit. After you save the attendance updates, Salesforce updates the corresponding disbursements for the participants.

See Also

- [Program and Case Management](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt.htm&language=en_US)
- [Assign Participants to Schedules and Sessions](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_benefits_manage_participants.htm&language=en_US)