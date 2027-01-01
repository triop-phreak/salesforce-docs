---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7e8231465b8cb5323bf59957b652294207d48e45719e0199685bff65816ea0b
title: Control Workloads Using Scheduling Constraints
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shifts_create_sched_constraint.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_sched_constraint.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5c886ca452d7eb1ee85c8c3eb5f6e4b61b7c1a15a94fb287248b9592a81ece5
description: Constraints establish maximum boundaries for work hours and shift assignments. Attach constraints directly to individual service resource records or broader service territory records.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Control Workloads Using Scheduling Constraints

Constraints establish maximum boundaries for work hours and shift assignments. Attach constraints directly to individual service resource records or broader service territory records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-shift_management-264-0-0-production-enus/62ed1579-88c2-4f77-9eb3-c29f4ca6d9f0/images/icon_note.png)

Note You can create up to 50 scheduling constraints.

A scheduling rule looks first for a constraint on the service resource. If there isn't one, then the rule looks for a scheduling constraint on the service territory. If you don't know what limits to set, it's OK to set up constraints with empty values.

1. Open **Scheduling Constraints** from the App Launcher.
2. Click **New**.
3. Name your scheduling constraint, and fill in the related details.
4. Save your changes.
5. Open **Service Resources** or **Service Territories** from the App Launcher.
6. Click the name of a service resource or service territory.
7. Scroll to the Scheduling Constraints field, add your constraint, and save your changes.

#### See Also

- [Accelerate Implementation with the Configuration Checklist](https://help.salesforce.com/s/articleView?id=xcloud.shifts_setup_checklist.htm&release=264.0.0&type=5 "Configure these core items before creating and assigning shifts.")
- [Match Qualified Talent Using Skills and Certifications](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_assign_skills.htm&release=264.0.0&type=5 "Create and assign skills that represent certifications and expertise, like Electrician Certification or Tier 2 Support. Assign skills to worker records so scheduling tools match qualified candidates to shifts that require those skills.")
- [Enforce Hard Boundaries with Scheduling Rules](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_sched_rule.htm&release=264.0.0&type=5 "Rules establish strict requirements that candidates must pass to be considered for a shift.")
- [Drive Strategic Goals Through Scheduling Objectives](https://help.salesforce.com/s/articleView?id=xcloud.shifts_create_sched_objective.htm&release=264.0.0&type=5 "Objectives score eligible candidates based on business priorities. Planners and administrators set scheduling objectives to optimize scheduling.")