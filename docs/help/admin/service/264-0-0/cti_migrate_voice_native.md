---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bd3debdf315200ce1b632f899f59eab6f85b5b4f8fb373353497adaa3130187
title: Replace Open CTI with Salesforce Voice with Native Telephony (Path 4)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cti_migrate_voice_native.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cti_migrate_voice_native.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08b8a8745182c6526c478e7a20b2e05fa81f681b09e0facc903ad799c905906a
description: Learn how to migrate from Open CTI to Salesforce Voice with Native Telephony, where Salesforce provides the telephony service end-to-end. This migration path is the most self-contained option — no third-party telephony vendor and no AWS account required.
products:
  - Service Cloud
release: "264"
---
# Replace Open CTI with Salesforce Voice with Native Telephony (Path 4)

Learn how to migrate from Open CTI to Salesforce Voice with Native Telephony, where Salesforce provides the telephony service end-to-end. This migration path is the most self-contained option — no third-party telephony vendor and no AWS account required.

In this path, Salesforce provides both the telephony platform and the rep experience. Salesforce acts as the carrier, handling call routing, PSTN connectivity, and recording storage. You configure everything through Salesforce Setup.

**What You Keep**

In this migration path, you keep:

- Your phone numbers, which can be ported to Salesforce as your new carrier
- Your rep workflows and case management processes
- Your Omni-Channel queue and routing configuration for non-voice channels

**What Changes**

Here's what changes when you migrate:

- Your telephony vendor and carrier relationship is replaced by Salesforce as the carrier. Any existing carrier contracts may need to be terminated.
- IVR and call routing configuration moves from your current telephony provider to Salesforce Flow and Omni-Channel routing.
- The rep UI, presence, and call handling move from the Open CTI adapter to the Salesforce Voice softphone and Omni-Channel.
- Telephony billing is consolidated into your Salesforce contract.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note Salesforce Voice with Native Telephony is available in a limited set of countries and regions. Before planning your migration, confirm that your country is supported. Contact your Salesforce account executive for availability.

1. Check the [Salesforce Voice Considerations](https://help.salesforce.com/s/articleView?id=service.afcc_sv_begin.htm&language=en_US) and confirm that native telephony is available in your region.
2. Contact your Salesforce account executive to enable Salesforce Voice with Native Telephony for your org and purchase phone numbers or arrange porting.
    
    Salesforce provisions numbers directly. If you're porting existing numbers from your current carrier, initiate the porting request early. Porting can take two to four weeks depending on your carrier.
3. [Set up Salesforce Voice with Native Telephony](https://help.salesforce.com/s/articleView?id=service.afcc_sv_setup.htm&language=en_US) in your Salesforce org.
4. Complete the shared migration steps documented in [Shared Steps for Open CTI Migration](https://help.salesforce.com/s/articleView?id=service.cti_migrate_shared.htm&release=264.0.0&type=5 "If you're migrating from Open CTI to another Voice solution from Salesforce, complete these steps regardless of your migration path.").
5. Build your inbound call routing in Omni-Channel flows.
    
    Native Telephony doesn't use Amazon Connect contact flows. Call routing is handled entirely by Omni-Channel flows in Salesforce Flow Builder. Use the Omni-Channel flow templates for Voice as a starting point.
6. Test call quality and failover in your sandbox before cutover.
    
    Place test calls using both internal extensions and external numbers. Validate that calls route correctly, recordings are captured, and screen pop fires as expected.

**Roadblocks to Watch For**

When following this migration path, watch out for these issues.

- **Geographic availability:** Native Telephony is not available in all countries. Confirm availability for all locations where your contact center operates before committing to this path.
- **Carrier contract termination:** If you have a fixed-term contract with your current telephony carrier, factor in early termination fees when building your migration business case.
- **IVR rebuild:** All IVR logic — menus, prompts, hold music, call transfers — must be rebuilt in Salesforce Omni-Channel flows. This is the most time-intensive part of a native telephony migration. Inventory your current IVR flows before you start.
- **Number porting timelines:** Porting numbers from your existing carrier to Salesforce takes time and requires cooperation from both carriers. Plan for two to four weeks minimum and schedule the cutover accordingly.
- **Existing Open CTI custom code:** Any custom JavaScript in your Open CTI adapter — screen pop logic, call logging, reporting hooks — must be replaced with Omni-Channel flows or Apex. Inventory all custom code before you start.