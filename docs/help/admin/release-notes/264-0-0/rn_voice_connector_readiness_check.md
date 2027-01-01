---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d683069779b22a8775e054f51d6fd7ef78777433ad249c8f54dd55be8b8f37e
title: Stabilize Rep Experience by Preventing Calls Before Reps Are Ready
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_voice_connector_readiness_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_connector_readiness_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7799d1c61ab8ec0c40ac872aaf47a34e01def919dcc25417be535c9e393908e
description: Keep Omni-Channel from assigning work to your Salesforce Voice with Partner Telephony reps before their telephony connector has fully loaded. Voice Connector Readiness Check lets reps know that Salesforce is still working to make them available and prevents them from receiving work until single sign-on (SSO) is complete and their Voice connector is ready. By default, an additional base-level check makes sure that reps are accurately configured for the contact center before they can access voice or blended (voice plus other channel) presence statuses.
products:
  - Cross Cloud
release: "264"
---
# Stabilize Rep Experience by Preventing Calls Before Reps Are Ready

Keep Omni-Channel from assigning work to your Salesforce Voice with Partner Telephony reps before their telephony connector has fully loaded. Voice Connector Readiness Check lets reps know that Salesforce is still working to make them available and prevents them from receiving work until single sign-on (SSO) is complete and their Voice connector is ready. By default, an additional base-level check makes sure that reps are accurately configured for the contact center before they can access voice or blended (voice plus other channel) presence statuses.

**Where:** This change is available in Salesforce orgs with these [telephony models](https://help.salesforce.com/s/articleView?id=service.voice_telephony_models.htm&language=en_US).

- Salesforce Voice with Partner Telephony

[View supported editions for Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&language=en_US&type=5).

**How:** There are two levels of validation, a Voice connector readiness check and a base-level check.

- The Voice connector readiness check is a system validation that waits for SSO and Voice connector loading. New for Winter ’27, you can turn on the Voice Connector Readiness Check setting in Contact Center Details for Salesforce Voice with Partner Telephony contact centers with blended routing (where a partner routes calls while Omni-Channel routes other work such as cases). The setting is on by default for partner contact centers using Omni-Channel Unified Routing and for Agentforce Contact Center.
- The base-level check was new by default in Summer ’26. This check is for all contact centers with Salesforce Voice, regardless of telephony model. If this check fails, reps can't switch to voice or blended presence statuses. For details, see this [Knowledge Article](https://help.salesforce.com/s/articleView?id=005318906&type=1&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note If unintended Voice connection errors appear in your console, review the presence configuration mapping for reps. See the Salesforce Knowledge Article: [Validate Readiness for Omni-Channel Voice and Blended Presence Status](https://help.salesforce.com/s/articleView?id=005318906&language=en_US&type=1).

![Omni-Channel showing still connecting, successfully connected, and a failure state.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_voice_connector_readiness.png)

#### See Also

- [_Salesforce Help_: Prevent Reps from Receiving Calls until SSO is Complete (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=service.voice_connector_readiness.htm&language=en_US&type=5)
- [_Salesforce Help_: Troubleshoot Salesforce Voice, How Do I Troubleshoot Omni-Channel Login and SSO Issues section](https://help.salesforce.com/s/articleView?id=service.voice_troubleshooting_tips.htm&language=en_US&type=5)
- [_Salesforce Knowledge Article_: Validate Readiness for Omni-Channel Voice and Blended Presence Status (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=005318906&language=en_US&type=1)
- [Troubleshoot Error and Information Codes for Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.afcc_sv_troubleshoot_error_info_code.htm&language=en_US&type=5)