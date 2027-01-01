---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4e60d4ef150bdca778846de93c886ed66a0074c6d74ae2003bf87a580c8aebf
title: Give Reps Control Over Their Caller ID with Direct-to-Rep Numbers for Outbound Calls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_afcc_outbound_cli.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_afcc_outbound_cli.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57509f6c72223d272cadfe855ee271d1c8b023910e1b433e300431b186cd74af
description: Assign outbound phone numbers to your service reps for caller line identification (CLI), so they can select from available numbers while calling customers from the Omni-Channel widget. Customers get a consistent, recognizable number to call back, and reps can switch between numbers as needed.
products:
  - Cross Cloud
release: "264"
---
# Give Reps Control Over Their Caller ID with Direct-to-Rep Numbers for Outbound Calls

Assign outbound phone numbers to your service reps for caller line identification (CLI), so they can select from available numbers while calling customers from the Omni-Channel widget. Customers get a consistent, recognizable number to call back, and reps can switch between numbers as needed.

**Where:** This change is available in Salesforce orgs with this [telephony model](https://help.salesforce.com/s/articleView?id=service.voice_telephony_models.htm&language=en_US&type=5).

- Salesforce Voice (Native Telephony)

[View supported editions for Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&language=en_US&type=5).

**Who:** To assign direct-to-rep outbound phone numbers, you need the Agentforce Contact Center Admin (Salesforce Voice) permission set. To view and select outbound CLI numbers, reps need the Agentforce Contact Center Rep (Salesforce Voice) permission set.

**How:** To assign a number to a rep, go to **Communication Channels** from Setup, and turn on the **Enable as Caller ID** setting for a number. Then, create a communication channel for the number, set the routing type as **User**, and select the rep.

Reps can select from assigned numbers from a dropdown menu in the Omni-Channel widget. If a rep selects **Automatic**, Salesforce checks voice configurations and flows to determine the CLI number, or falls back to the org's default number.

![Omni Widget dropdown menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_afcc_outboundcli1.png)

#### See Also

- [_Salesforce Help_: Set Up Direct-to-Rep Numbers for Outbound Calls](https://help.salesforce.com/s/articleView?id=service.afcc_sv_dta_outbound_cli.htm&type=5&language=en_US)
- [_Salesforce Help_: Select Your Outbound Caller ID While Making Calls](https://help.salesforce.com/s/articleView?id=service.afcc_sv_select_caller_id.htm&type=5&language=en_US)