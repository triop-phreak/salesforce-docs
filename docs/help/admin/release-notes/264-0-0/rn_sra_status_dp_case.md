---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9afc1af9b264a6856c165b1ab45b1275110660e2111de616f89c338e2c9897c5
title: Know When Service Assistant Is Active for Case Dynamic Plans with a Status Indicator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_status_dp_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_status_dp_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bef9d3e055090d302810c8d79ffff5983d4378173140fb5e274ff10bc15cc0f2
description: Service reps now see a status indicator in the Service Assistant component that shows “Service Assistant is working on it…” while Service Assistant processes the record details. Previously, service reps waited for the service plan summary to appear without knowing whether anything was happening.
products:
  - Cross Cloud
release: "264"
---
# Know When Service Assistant Is Active for Case Dynamic Plans with a Status Indicator

Service reps now see a status indicator in the Service Assistant component that shows “Service Assistant is working on it…” while Service Assistant processes the record details. Previously, service reps waited for the service plan summary to appear without knowing whether anything was happening.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Agentforce for Service and Agentforce 1 editions. The Service Planner Add-on and Adaptive Experience Add-on licenses are required.

**Feature Support:** This change applies to Service Assistant for Case with dynamic plans. Guidance plans already show a status indicator. Dynamic plans for messaging and voice have their own status indicators.

**When:** This feature is generally available starting October 14, 2026.

**Who:** To see the status indicators for case dynamic plans, service reps need the Service Planner User permission set.

**Why:** The status indicator confirms that Service Assistant is working, so service reps know it’s active instead of wondering whether it stalled. Service reps see “Service Assistant is working on it…” when they:

- Open a case record page and the case meets your eligibility criteria.
- Click **Start Plan**.
- Complete a step and Service Assistant generates the next step.
- Confirm an action that Service Assistant presents in a step.
- Enter a message in the chat and wait for a response, such as looking up knowledge information or requesting an action.

There are several scenarios where the status indicator doesn’t appear or its presence is limited.

- The indicator disappears as soon as a capability card, such as the Case Catch-Up & Insights card, appears in the component before the service plan summary shows. After the card loads, the service plan summary continues to generate, but the status indicator isn’t shown.
- The indicator doesn’t appear when Service Assistant regenerates a plan step because of new case information, such as a grounding field update, a new email, or a new or edited comment. The new step with the updated information shows automatically with no status indicator that a new step is generating based on the new information.
- The indicator doesn’t appear when the eligibility check fails. Service reps see an ineligibility error message. If the record is later updated to become eligible, the status indicator still doesn’t appear.

**How:** The status indicator is enabled by default and requires no setup.

![Service Assistant component showing the “Service Assistant is working on it…” status indicator](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_status_indicator_case_dp.png)

#### See Also

- [_Salesforce Help:_ Work with Dynamic Plans in Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&language=en_US)
- [_Salesforce Help:_ Status Indicator Behavior for Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp_status.htm&language=en_US)