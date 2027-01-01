---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6107293369051b87167b92dbe039ebb3cdd493844fbad17e303caa1384b94688
title: Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_byocarrier_compliance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_byocarrier_compliance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 094ee2b236af16cbb84e6621bdb7821499ba7f9c52fc007efa59ca05a59feb7d
description: Understand your compliance responsibilities when using Bring Your Own Carrier trunks with Salesforce. For Bring Your Own Carrier numbers, both attestation and emergency services setup are your carrier's responsibility—coordinate with them directly to ensure compliance.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Compliance

Understand your compliance responsibilities when using Bring Your Own Carrier trunks with Salesforce. For Bring Your Own Carrier numbers, both attestation and emergency services setup are your carrier's responsibility—coordinate with them directly to ensure compliance.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## STIR/SHAKEN

If you're making outbound calls through your Bring Your Own Carrier trunk, here's what you need to know: Salesforce doesn't handle STIR/SHAKEN attestation for those calls—that's your carrier's responsibility.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note

Calls from Salesforce-managed numbers automatically get Full Attestation (A). But if you're using Bring Your Own Carrier numbers, your attestation level depends on what your carrier assigns. We recommend reaching out to your carrier to make sure your outbound calls are getting the highest attestation level they can provide.

## Emergency Services

Salesforce routes emergency calls originating from Bring Your Own Carrier trunks to the carrier. However, additional setup with your carrier is required to ensure emergency calling works correctly. Getting the call routed correctly, providing accurate location information, and making sure it reaches the right emergency dispatcher (PSAP) is your carrier's responsibility.

If you're switching from Salesforce-managed numbers to Bring Your Own Carrier numbers, any emergency services setup you had in AFCC (including RedSky integration) doesn't carry over to your Bring Your Own Carrier carrier. You'll need to contact your carrier directly and give them the exact physical address where each phone number is being used. This is really important—without accurate location info, emergency responders might not be able to find you in an emergency.