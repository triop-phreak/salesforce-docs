---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae66f1d1600d83ec22b4913dab1878bb7e45b5a227c5fa971dab103db28cf264
title: Minimize Overtime Service Objective
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_optimization_theory_service_objectives_min_overtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_min_overtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80782282a3d5b0c9bcba7d0233ba7388e2bf8435199c28311dca0f97e2647903
description: Use the Field Service Minimize Overtime objective to reduce the duration of time that service appointments are scheduled into extended hours. Scheduling during overtime hours is generally less desirable than during standard working hours because overtime usually comes at a higher cost and causes strain on service resources.
products:
  - Field Service
release: "264"
---
# Minimize Overtime Service Objective

Use the Field Service Minimize Overtime objective to reduce the duration of time that service appointments are scheduled into extended hours. Scheduling during overtime hours is generally less desirable than during standard working hours because overtime usually comes at a higher cost and causes strain on service resources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

Include this objective in a scheduling policy to control how much you trade off other scheduling preferences to reduce overtime used for scheduling. Overtime hours are represented by Extended time slots in operating hours or Extended shifts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

An Extended time slot or shift is considered as overtime only if it’s created immediately after a normal time slot or shift. For example, an 8:00 AM to 5:00 PM normal time slot and 5:00 PM to 7:00 PM extended time slot. If an extended time slot or shift is created before normal working hours, between two normal working hours, or not immediately following normal working hours, it isn’t considered as overtime by this objective.

During schedule creation, the objective calculates the amount of overtime added to the schedule. Added overtime means the objective considers only the difference in total overtime between the old schedule and the new schedule. For example, a new appointment needs to be scheduled, and three options for the appointment exist.

- Option 1: Overall overtime added to the schedule is 65 minutes.
- Option 2: Overall overtime added to the schedule is 38 minutes.
- Option 3: Overall overtime added to the schedule is 0 minutes (no overtime).

Of the three options, option 3 is preferred, because the difference in overtime is the lowest out of all available options (0 minutes).

Every minute of an appointment scheduled in Extended time is considered as overtime. This time also includes any:

- Travel time during Extended time, unless it’s within the parameters configured in the Resource Availability rule to allow for travel to home at the resource’s expense.
- Break time that takes place during Extended time.

## When You’re Using Enhanced Scheduling and Optimization

Each minute of Extended time that’s used is penalized. The penalty can be calculated as x minutes in Extended time divided by a 2-hour scale (2 hours x 60 minutes per hour). The total penalty points are multiplied by the weight of the Minimize Overtime objective in the scheduling policy to determine the resulting score of the schedule for that appointment.

When you use Get Candidates, the assessed penalty is normalized on a 0 to 100 scale to display the objective score explanation.

## When You’re Not Using Enhanced Scheduling and Optimization

The duration of time that is used in Extended time is graded on the 0 to 2 hour scale. If more than 2 hours of Extended time is used, the worst possible grade is 0. The graded value of the schedule for that appointment is multiplied by the weight of the Minimize Overtime objective in the scheduling policy to determine the resulting score of the schedule for that appointment.

When you use scheduling operations that aren’t optimization, such as Book Appointment, Get Candidates, Schedule, Fill-In Schedule and Group Nearby actions, the objective score isn’t based on using a scale. Instead, the score is determined relative to the other scheduling options.

#### See Also

- [Manage Scheduling Policies](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling.htm&type=5&language=en_US)
- [Fine-Tune the Scheduling Policy](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_policy_tuning.htm&type=5&language=en_US)
- [Operating Hours Fields for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_oh_fields.htm&type=5&language=en_US)