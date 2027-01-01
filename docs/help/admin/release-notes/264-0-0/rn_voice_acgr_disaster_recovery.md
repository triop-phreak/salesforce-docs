---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a87bd4257baaed11b824c5345e7fab627af50b6008cd8d2b6ea541540216dfe
title: Keep Reps Informed During Regional Switches for Amazon Connect Disaster Recovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_voice_acgr_disaster_recovery.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_acgr_disaster_recovery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ea4d215d61a9047cc37a3ac0d39abc80873f290d3bb22304d956e85b31834ce
description: Reduce confusion during regional switches by giving your reps real-time notifications during outages. A region indicator also displays the connected contact center region at all times. Additionally, for manually integrated contact centers, you can configure rep statuses to automatically go offline after a region switch if required.
products:
  - Cross Cloud
release: "264"
---
# Keep Reps Informed During Regional Switches for Amazon Connect Disaster Recovery

Reduce confusion during regional switches by giving your reps real-time notifications during outages. A region indicator also displays the connected contact center region at all times. Additionally, for manually integrated contact centers, you can configure rep statuses to automatically go offline after a region switch if required.

**Where:** This change is available in Salesforce orgs with these [telephony models](https://help.salesforce.com/s/articleView?id=service.voice_telephony_models.htm&type=5&language=en_US).

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect (also available for Voice manually integrated with your Amazon Connect instance)

[View supported editions for Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&type=5&language=en_US)

**How:** The region indicator appears automatically in the Omni-Channel widget settings pane after reps log in, and notifications appear on the widget itself.

![region indicator](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/voice_dr264.png)

For manually integrated contact centers that use Global sign-in for Disaster Recovery, add an attribute to your import XML configuration to update rep statuses to offline after a region switch. By default, reps retain their current statuses in the new region as well.

#### See Also

- [_Salesforce Help_: Disaster Recovery for Voice Manually Integrated with Amazon Connect (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=service.voice_dr_flex_provisioning.htm&language=en_US)