---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfdddc2ed2fbd03aa22fbad51722e20edc36553f4e51767d21d7a7010eeedace
title: Drive Strategic Goals Through Scheduling Objectives
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shifts_create_sched_objective.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_sched_objective.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18d5e61c9729c53f2ad42dfeb346facf0946b510787b8eaeadfe7558e7e5a3be
description: Objectives score eligible candidates based on business priorities. Planners and administrators set scheduling objectives to optimize scheduling.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Drive Strategic Goals Through Scheduling Objectives

Objectives score eligible candidates based on business priorities. Planners and administrators set scheduling objectives to optimize scheduling.

Create scheduling objectives that reflect your scheduling goals. When a planner matches workers to shifts, the scheduling engine gives each objective equal weight.

1. From Setup, in the Quick Find box, enter Scheduling, and then select **Objectives**.
2. Click **New**.
3. Name your scheduling objective and add a description.
4. Select the type of scheduling objective. If the objective type uses fields, enter values in the fields that appear.
    
    We predefine these objective types.
    
    - Maximized Preferences—When workers define their preferred operating hours and create a service resource preference, the scheduling tools consider each worker's preference when identifying candidates for shifts.
    - Balance Shifts—Scheduling balances the number of shifts across workers within the specified time period.
    - Balance Non-Standard Shifts—Scheduling balances the number of non-standard shifts across workers within the specified time period.
5. Click **Save**. Or to save and add more objectives, click **Save & New**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-shift_management-264-0-0-production-enus/62ed1579-88c2-4f77-9eb3-c29f4ca6d9f0/images/icon_example.png)

Example

Create a scheduling objective of type Balance Shifts. The fields define how many days to consider when balancing shift assignments. For example, if you enter 10 in **Days Before Shift** and 50 in **Days After Shift**, the scheduling tool balances assignments across a 60-day window that spans 10 days before each shift and 50 days after it.

#### See Also

- [Accelerate Implementation with the Configuration Checklist](https://help.salesforce.com/s/articleView?id=xcloud.shifts_setup_checklist.htm&release=264.0.0&type=5 "Configure these core items before creating and assigning shifts.")
- [Match Qualified Talent Using Skills and Certifications](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_assign_skills.htm&release=264.0.0&type=5 "Create and assign skills that represent certifications and expertise, like Electrician Certification or Tier 2 Support. Assign skills to worker records so scheduling tools match qualified candidates to shifts that require those skills.")
- [Enforce Hard Boundaries with Scheduling Rules](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_sched_rule.htm&release=264.0.0&type=5 "Rules establish strict requirements that candidates must pass to be considered for a shift.")
- [Control Workloads Using Scheduling Constraints](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_sched_constraint.htm&release=264.0.0&type=5 "Constraints establish maximum boundaries for work hours and shift assignments. Attach constraints directly to individual service resource records or broader service territory records.")