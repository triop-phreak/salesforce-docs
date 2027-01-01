---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 303f21b6fdad66581c7890bfc3a8b6eed93bd7f663e1560a08fc541c090f162d
title: Work with Service Assistant After a Case Is Closed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_case_persistence.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_case_persistence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccfdeddf27841fb742009ccee7576bb88039f0416c2403b480c206f95db49776
description: After a case is closed, Service Assistant now stays active until the case is deleted so service reps can complete wrap-up tasks by using the agent chat. For example, reps can ask for a session summary, draft a follow-up email, or ask knowledge questions. All interactions are saved to the component feed. Previously, the agent chat box and Service Assistant were disabled when a case was closed.
products:
  - Cross Cloud
release: "264"
---
# Work with Service Assistant After a Case Is Closed

After a case is closed, Service Assistant now stays active until the case is deleted so service reps can complete wrap-up tasks by using the agent chat. For example, reps can ask for a session summary, draft a follow-up email, or ask knowledge questions. All interactions are saved to the component feed. Previously, the agent chat box and Service Assistant were disabled when a case was closed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note This feature is in preview and is available starting on the date specified in the When section. The date is subject to change.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Einstein for Service, Agentforce for Service, and Agentforce 1 editions. This feature requires the Service Planner Add-on and Adaptive Experience Add-on licenses.

**Feature Support:** This change applies to Service Assistant for Case with guidance plans and dynamic plans.

**When:** This change is available starting December 2, 2026.

**Who:** To work with Service Assistant after a case is closed, service reps need the Service Planner User permission set.

**Why:** Reps can close a case as soon as the customer's issue is resolved and still finish follow-up work with the same help they had during the case. They don't need to hold a case open or switch to other tools for wrap-up tasks. Because every interaction is saved to the component feed, the record of that work stays with the case. Service Assistant also stays current after closure. If a case field or a grounding record is updated, Service Assistant creates new steps to reflect the change.

**How:** This feature is enabled by default and requires no setup.

#### See Also

- [_Salesforce Help:_ Work with Dynamic Plans in Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&type=5&language=en_US)