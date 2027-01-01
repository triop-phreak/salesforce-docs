---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffd0c8b499d6970aada7ae89196e8ad7b0e97e0d674d34366bceeb20d40fe018
title: Update Case Grounding Data in Real Time as Fields and Comments Change
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_regrounding.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_regrounding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73b740046074ac457f5c2231c904f1bd62fdfff729c2ee260d9b3f56541c941d
description: Service Assistant for Case now regenerates the current dynamic plan step in real time when a case field is updated, a case comment is added, or an existing comment is edited. Previously, Service Assistant tracked case field and comment updates but didn't apply them until the active step was completed and the next step was created. Automatic regeneration only occured for new case emails.
products:
  - Cross Cloud
release: "264"
---
# Update Case Grounding Data in Real Time as Fields and Comments Change

Service Assistant for Case now regenerates the current dynamic plan step in real time when a case field is updated, a case comment is added, or an existing comment is edited. Previously, Service Assistant tracked case field and comment updates but didn't apply them until the active step was completed and the next step was created. Automatic regeneration only occured for new case emails.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Einstein for Service, Agentforce for Service, and Agentforce 1. Service Assistant for Case with dynamic plans requires the Service Planner add-on and Adaptive Experience add-on licenses.

**Feature Support:** This feature is supported in Service Assistant for Case with dynamic plans. For guidance plans, Service Assistant continues to track the fields and object updates and incorporates the new data when service reps manually redraft the plan.

**When:** This change is available starting September 30, 2026.

**Who:**

- To turn on context updates for case fields and comments, Salesforce admins need the Service Planner Builder permission set.
- To view updated case field and comment data in plan steps, service reps need the Service Planner User permission set.

**How:** From the Service AI Grounding Setup page, select the case fields and objects you want to ground on. Then, on the Case tab of the Service Assistant Setup page, turn on Dynamic Plans. In the Update Plans with Case Signals section, turn on Update Plan Context When Case Fields Change, Update Plan Context When Case Comments Change, or both. If you enable grounding on Case Emails through Service AI Grounding, Service Assistant tracks email updates and regenerates the active step by default.

![Re-grounding case data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_regrounding.png)

#### See Also

- [_Salesforce Help:_ Set Up Dynamic Plan Context Updates](https://help.salesforce.com/s/articleView?id=service.sp_dp_context.htm&language=en_US)
- [_Salesforce Help:_ Customize Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_dp_customize.htm&language=en_US)
- [_Salesforce Help:_ Grounding with Case Record Data](https://help.salesforce.com/s/articleView?id=service.sp_record_data_case.htm&language=en_US)
- [_Salesforce Help:_ Set Up Service Assistant for Case](https://help.salesforce.com/s/articleView?id=service.sp_setup_case.htm&language=en_US)