---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a01ec67f05754d2e6edffdcf22b87c377a0aa2369a54a9fdebdc74fc0cc941f
title: Start Case Dynamic Service Plans Automatically
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_case_dp_auto_start.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_case_dp_auto_start.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb018b76f8a1199da02dfcc7c2351f6d9938ead665f8d861426e1b8318864634
description: Service Assistant for Case now skips the service plan summary and shows the first step of the dynamic plan right away, so service reps can start resolving the customer’s issue faster. Previously, service reps waited for the service plan summary to generate and then clicked Start Plan to initiate a service plan.
products:
  - Cross Cloud
release: "264"
---
# Start Case Dynamic Service Plans Automatically

Service Assistant for Case now skips the service plan summary and shows the first step of the dynamic plan right away, so service reps can start resolving the customer’s issue faster. Previously, service reps waited for the service plan summary to generate and then clicked Start Plan to initiate a service plan.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions, and in Agentforce for Service and Agentforce 1 editions. This feature requires the Service Planner and Adaptive Experience add-ons.

**Feature Support:** This change applies to Service Assistant for Case with dynamic plans.

**When:** This feature is generally available starting November 3, 2026.

**Who:**

- To turn on Skip the Plan Summary & Start Plans Automatically, Salesforce admins need the Service Planner Builder permission set.
- To have service plans start automatically, service reps need the Service Planner User permission set.

**How:** From the Case tab on the Service Assistant Setup page, in the Define Service Plan User Experience section, turn on **Dynamic Plans**, and then turn on **Skip the Plan Summary & Start Plans Automatically**.

![Skip the Plan Summary & Start Plans Automatically setting turned on in the Case tab of the Service Assistant Setup page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_case_auto_start.png)

When you turn on Skip the Plan Summary & Start Plans Automatically, service reps see “Service Assistant is working on it…” in the component to indicate that the eligibility criteria are met and the service plan is generating. Then the first step of the plan shows automatically. Service reps don’t see a plan summary or have to click **Start Plan**.

![Example of Skip the Plan Summary & Start Plans Automatically for a service plan generated on a case record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_dp_start_case_ex.png)

#### See Also

- [_Salesforce Help:_ Customize Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_dp_customize.htm&language=en_US)
- [_Salesforce Help:_ Turn On Automatic Plan Start for Case](https://help.salesforce.com/s/articleView?id=service.sp_dp_start_case.htm&language=en_US)