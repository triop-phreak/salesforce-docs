---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8eec031f696ba54ead682973aa0147828a23bb07299bd85188da6ae0522002fb
title: Accelerate Implementation with the Configuration Checklist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shifts_setup_checklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shifts_setup_checklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b61b4ce0d85fc943d22a7e8e9b6270d7f1248f3e8eb63380e3b45d4bd83a34d8
description: Configure these core items before creating and assigning shifts.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Accelerate Implementation with the Configuration Checklist

Configure these core items before creating and assigning shifts.

If you set up Frontline Workforce Management to create a capacity plan, you completed some steps already. If you completed a step, skip it and proceed to the next one.

  
| Step | Configuration | Documentation |
| --- | --- | --- |
| 1 | Assign permission sets to administrative users and workers. | [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US) |
| 2 | Set standard object permissions for Service Resource Preferences to View All Records. | [Edit Object Permissions in Profiles](https://help.salesforce.com/s/articleView?id=platform.perm_sets_object_perms_edit.htm&type=5&language=en_US) |
| 3 | Add related lists (Time Slots, Skill Requirements, Service Territory, Shifts, Skills, Preferences, Absences) to object layouts. | [Add a Related List to an Object](https://help.salesforce.com/s/articleView?id=service.fwm_add_related_list.htm&type=5&language=en_US) |
| 4 | Create operating hours with time slots to represent business operating hours. | [Create Operating Hours with Time Slots](https://help.salesforce.com/s/articleView?id=service.fwm_operating_hours.htm&type=5&language=en_US) |
| 5 | Create service territories for locations or operational territories. | [Create a Service Territory](https://help.salesforce.com/s/articleView?id=service.fwm_service_territory.htm&type=5&language=en_US) |
| 6 | Create a service resource record for each worker, set the Resource Type, and assign service territories. | [Create Service Resources for Service Reps](https://help.salesforce.com/s/articleView?id=service.omnichannel_skills_based_routing_create_service_resources.htm&type=5&language=en_US) |
| 7 | Create job profiles to associate with shifts. Map profiles to queues or align them with work types and skill requirements. | [Create a Job Profile](https://help.salesforce.com/s/articleView?id=service.fwm_create_job_profile.htm&type=5&language=en_US) |
| 8 | Create scheduling rules. A Match Territory rule is required. | [Enforce Hard Boundaries with Scheduling Rules](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_sched_rule.htm&release=264.0.0&type=5 "Rules establish strict requirements that candidates must pass to be considered for a shift.") |
| 9 | Create scheduling constraints, such as work limits, and attach them to service resources or service territories. | [Control Workloads Using Scheduling Constraints](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_sched_constraint.htm&release=264.0.0&type=5 "Constraints establish maximum boundaries for work hours and shift assignments. Attach constraints directly to individual service resource records or broader service territory records.") |
| 10 | Create scheduling objectives, such as Balance Shifts or Maximized Preferences. | [Drive Strategic Goals Through Scheduling Objectives](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_sched_objective.htm&release=264.0.0&type=5 "Objectives score eligible candidates based on business priorities. Planners and administrators set scheduling objectives to optimize scheduling.") |

#### See Also

- [Match Qualified Talent Using Skills and Certifications](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_assign_skills.htm&release=264.0.0&type=5 "Create and assign skills that represent certifications and expertise, like Electrician Certification or Tier 2 Support. Assign skills to worker records so scheduling tools match qualified candidates to shifts that require those skills.")
- [Enforce Hard Boundaries with Scheduling Rules](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_sched_rule.htm&release=264.0.0&type=5 "Rules establish strict requirements that candidates must pass to be considered for a shift.")
- [Control Workloads Using Scheduling Constraints](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_sched_constraint.htm&release=264.0.0&type=5 "Constraints establish maximum boundaries for work hours and shift assignments. Attach constraints directly to individual service resource records or broader service territory records.")
- [Drive Strategic Goals Through Scheduling Objectives](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_sched_objective.htm&release=264.0.0&type=5 "Objectives score eligible candidates based on business priorities. Planners and administrators set scheduling objectives to optimize scheduling.")