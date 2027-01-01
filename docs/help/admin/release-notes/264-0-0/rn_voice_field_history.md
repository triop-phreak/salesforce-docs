---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2ea1291c4741d6d59ac5fca0686ad6773aac2c126ee6cb5ce3e26d2106759f1
title: Keep an Audit Trail of Voice Call Record Changes (Pilot)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_voice_field_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_voice_field_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77c07f6d7afaa787579c1a420ad5fc6139884823794a473c7664c599de5245ab
description: Track changes to fields on the VoiceCall object. Select and monitor up to 20 fields. When a tracked field changes, a log entry captures the old value, the new value, the user who made the change, and the date and time. Activity fields aren't supported for history tracking.
products:
  - Cross Cloud
release: "264"
---
# Keep an Audit Trail of Voice Call Record Changes (Pilot)

Track changes to fields on the VoiceCall object. Select and monitor up to 20 fields. When a tracked field changes, a log entry captures the old value, the new value, the user who made the change, and the date and time. Activity fields aren't supported for history tracking.

**Where:** This change is available in Salesforce orgs with these [telephony models](https://help.salesforce.com/s/articleView?id=service.voice_telephony_models.htm&language=en_US&type=5).

- Salesforce Voice (Native Telephony)
- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect

[View supported editions for Salesforce Voice](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&language=en_US&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Tracking and monitoring changes of voice call records is a pilot service that is subject to the Pilot Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot is at the Customer's sole discretion. Contact your Account Executive to enroll in the pilot.

**How:** In Setup, go to Object Manager and select **VoiceCall**. Click **Fields & Relationships** and select **Set History Tracking**. Alternatively, in Setup, go to Field History Tracking, select **Voice Call**, and choose your fields. Then, choose up to 20 fields to monitor. To view the history of a record, add the VoiceCall History related list to your page layout. To view the changes in a report, create a custom report type for VoiceCall History. After it is created, the VoiceCall history option becomes available when creating reports.