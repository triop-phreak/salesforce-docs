---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd621590c1a95e599fcb7cbd4b5a7ae06c2e33beda4d0951b3bbc9869f6afc1b
title: Know When Guidance Service Plan Creation is in Progress with a Status Indicator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f09f85b774bb813d4a029b7fb02866cb204f100eee33bc0581b1414a96a1b1a0
description: Service reps now see a status indicator in the component that signals a service plan is being created. Previously, the component gave no indication that a plan was in progress, so reps had to wait until the plan summary appeared without knowing whether anything was happening.
products:
  - Cross Cloud
release: "264"
---
# Know When Guidance Service Plan Creation is in Progress with a Status Indicator

Service reps now see a status indicator in the component that signals a service plan is being created. Previously, the component gave no indication that a plan was in progress, so reps had to wait until the plan summary appeared without knowing whether anything was happening.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Einstein for Service, Agentforce for Service, and Agentforce 1 editions. This feature requires the Service Planner and Adaptive Experience add-ons.

**Feature support:** This change applies to Service Assistant for Case with guidance plans. There is no status indicator for dynamic plans for case, messaging, and voice.

**When:** This status indicator in guidance plans is available starting July 10, 2026.

**Why:** The status indicator confirms that Service Assistant is working, so reps know a plan is on the way instead of wondering whether the component stalled or isn’t working.

**How:** For guidance plans, this change is available by default and requires no setup. When a rep opens a record that meets your eligibility criteria, Service Assistant automatically starts generating the plan, and reps see a "Service plan summary in progress" status indicator.

![Status indicator for guidance plan](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_status.png)

#### See Also

- [_Salesforce Help:_ Work with Guidance Plans in Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_gp.htm&language=en_US)