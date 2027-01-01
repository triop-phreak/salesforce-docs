---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d159256dea0cfc6dc9bbd6fa38eae6aaf61fac08ff3c9b0c486f393d73a32eb0
title: Match Qualified Talent Using Skills and Certifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shifts_create_assign_skills.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_assign_skills.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3eea3172829a60acd59475cea5f5d7071ff9cabf4ca91e36f2ff373025c63cdc
description: Create and assign skills that represent certifications and expertise, like Electrician Certification or Tier 2 Support. Assign skills to worker records so scheduling tools match qualified candidates to shifts that require those skills.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Match Qualified Talent Using Skills and Certifications

Create and assign skills that represent certifications and expertise, like Electrician Certification or Tier 2 Support. Assign skills to worker records so scheduling tools match qualified candidates to shifts that require those skills.

1. From Setup, enter Skills in the Quick Find box, then select **Skills**.
2. Click **New**.
3. Enter a skill name, like Electrician Certification or Claims Level 1, a developer name, and a description.
4. Save your changes.
5. Assign the skill to a service resource.
    1. Open a service resource record and go to the Skills related list.
    2. Select a skill.
        
        Skip entering a skill level. Shift Scheduling and Frontline Workforce Management don't consider skill levels. To schedule using skill levels, assign separate skill records, like Level 1, Level 2, and Level 3, to job profiles and workers accordingly.
    3. Enter a start date and an end date if recertification is required. For example, if a worker must be recertified in a skill every six months, enter an end date that's six months later than the start date.
    4. Save your changes.

#### See Also

- [Accelerate Implementation with the Configuration Checklist](https://help.salesforce.com/s/articleView?id=xcloud.shifts_setup_checklist.htm&release=264.0.0&type=5 "Configure these core items before creating and assigning shifts.")
- [Enforce Hard Boundaries with Scheduling Rules](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_sched_rule.htm&release=264.0.0&type=5 "Rules establish strict requirements that candidates must pass to be considered for a shift.")
- [Control Workloads Using Scheduling Constraints](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_sched_constraint.htm&release=264.0.0&type=5 "Constraints establish maximum boundaries for work hours and shift assignments. Attach constraints directly to individual service resource records or broader service territory records.")
- [Drive Strategic Goals Through Scheduling Objectives](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_sched_objective.htm&release=264.0.0&type=5 "Objectives score eligible candidates based on business priorities. Planners and administrators set scheduling objectives to optimize scheduling.")