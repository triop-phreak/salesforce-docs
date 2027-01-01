---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 606f2b6057d69023d9644c3a29d66315bcd95395d42ede355de2d8bbbd377c7a
title: Enforce Hard Boundaries with Scheduling Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shifts_create_sched_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_sched_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca0645394475149e1a61d257cd90585a671649913f452b7ea1e7691bce83c64b
description: Rules establish strict requirements that candidates must pass to be considered for a shift.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Enforce Hard Boundaries with Scheduling Rules

Rules establish strict requirements that candidates must pass to be considered for a shift.

To make the scheduling tools work effectively, a Match Territory scheduling rule is required.

You can create these types of scheduling rules.

 
| Type | Description |
| --- | --- |
| Match Territory (Required) | Verifies that the candidate belongs to the shift's designated service territory. |
| Match Skills | Compares candidate skills to skill requirements on the shift's job profile. To schedule using skill levels, assign separate skill records, like Level 1, Level 2, and Level 3, to job profiles and workers accordingly. |
| Availability | Checks candidate availability, ruling out overlapping shift assignments, planned absences, or non-matching operating hours. |
| Match Queues (Frontline Workforce Management only) | Verifies queue membership for queue-based routing workflows. |
| Limit Non-Standard Shifts | Ensures candidates haven't reached their cap for non-standard or on-call shifts. |
| Rest Time in Minutes | Enforces minimum downtime between consecutive shift assignments. |
| Work Limit | Restricts maximum work hours or shift counts per day, week, or month. |

Create a Match Territory rule and any other scheduling rules that you want.

1. From Setup, in the Quick Find box, enter Workforce Engagement Management, select **Scheduling**, and then select **Rules**.
2. Click **New**.
3. Name your scheduling rule and add a description.
4. Select the rule type. If the rule uses a scheduling constraint, select the constraint. To add a custom constraint, use the Object Manager and add a custom field on the Scheduling Constraint object.
5. Click **Save**. Or to save and add more rules, click **Save & New**.

Shift scheduling tools, including Get Candidates, Batch Assign, and Mass Shift Update, then check your rules when matching candidates to shifts. When the scheduling logic looks for candidates to assign to shifts, it considers only candidates that pass all of the rules.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-shift_management-264-0-0-production-enus/62ed1579-88c2-4f77-9eb3-c29f4ca6d9f0/images/icon_example.png)

Example

To limit the number of hours that a worker can work each day, create a rule of type Work Limit. Your rule can check a scheduling constraint on a service resource or service territory to see if the worker has reached the limit for assigned shift hours in a single day.

#### See Also

- [Accelerate Implementation with the Configuration Checklist](https://help.salesforce.com/s/articleView?id=xcloud.shifts_setup_checklist.htm&release=264.0.0&type=5 "Configure these core items before creating and assigning shifts.")
- [Match Qualified Talent Using Skills and Certifications](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_assign_skills.htm&release=264.0.0&type=5 "Create and assign skills that represent certifications and expertise, like Electrician Certification or Tier 2 Support. Assign skills to worker records so scheduling tools match qualified candidates to shifts that require those skills.")
- [Control Workloads Using Scheduling Constraints](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_sched_constraint.htm&release=264.0.0&type=5 "Constraints establish maximum boundaries for work hours and shift assignments. Attach constraints directly to individual service resource records or broader service territory records.")
- [Drive Strategic Goals Through Scheduling Objectives](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_sched_objective.htm&release=264.0.0&type=5 "Objectives score eligible candidates based on business priorities. Planners and administrators set scheduling objectives to optimize scheduling.")