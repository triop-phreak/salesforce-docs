---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3648a65dd4709ec3e5740113fbf50e86608f546d73b60a52d08c68be4b93d635
title: Know When a Messaging Session or Voice Call Isn't Eligible for Service Assistant with an Error Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_msg_vc_error.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_msg_vc_error.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4c234efb03dd2c50d010b0e05fd5366c2b8ba80c7f9bed79089a0cdb379caab
description: When a messaging session or voice call doesn't meet your eligibility criteria, Service Assistant now shows an error message in the component. Previously, no error message appeared, and the "Service Assistant is listening…" indicator kept showing even when the customer clearly stated an issue in the chat or call. Service reps couldn't tell that Service Assistant wasn't going to generate a service plan.
products:
  - Cross Cloud
release: "264"
---
# Know When a Messaging Session or Voice Call Isn't Eligible for Service Assistant with an Error Message

When a messaging session or voice call doesn't meet your eligibility criteria, Service Assistant now shows an error message in the component. Previously, no error message appeared, and the "Service Assistant is listening…" indicator kept showing even when the customer clearly stated an issue in the chat or call. Service reps couldn't tell that Service Assistant wasn't going to generate a service plan.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Agentforce for Service and Agentforce 1 editions. The Service Planner Add-on and Adaptive Experience Add-on licenses are required.

**Feature Support:** This change applies to Service Assistant for Messaging and Voice with dynamic plans.

**When:** This change is available starting December 8, 2026.

**Who:** To see the error message, service reps need the Service Planner User permission set.

**How:** The error message shows by default when you've configured your eligibility criteria as part of the setup for Service Assistant for Messaging and Service Assistant for Voice. The “Service Assistant is listening…” indicator shows in the component by default when the eligibility criteria aren’t met, to let service reps know that Service Assistant is still active.

![Messaging and voice eligibility error message](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_msg_vc_ec_error.png)

#### See Also

- [_Salesforce Help:_ Service Plan Eligibility Criteria](https://help.salesforce.com/s/articleView?id=service.sp_eligibility_reference.htm&type=5&language=en_US)
- [_Salesforce Help:_ Status Indicator Behavior for Messaging and Voice](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp_status.htm&type=5&language=en_US)
- [_Salesforce Help:_ Work with Dynamic Plans in Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_component_usage_dp.htm&type=5&language=en_US)