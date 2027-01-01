---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f999d1b757236c0a3a50ca2e791d72e3970175057e4f49609854b3720048ecf6
title: Edit Electronic Signature Envelope Configurations for Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_edit_electronic_signature_envelope_configurations_for_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_edit_electronic_signature_envelope_configurations_for_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3a53f13d10be71eb78e03d390f845b49c5145ece22238cc4fb4b3a3c0a3fe5f
description: Using the Electronic Signature Envelop Config the system admin can define the default reminders and expiration timeframes for envelopes submitted for e-signature.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Edit Electronic Signature Envelope Configurations for Contracts

Using the Electronic Signature Envelop Config the system admin can define the default reminders and expiration timeframes for envelopes submitted for e-signature.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note This Electronic Signature Envelope Config setup is only applicable if the Signature Settings are not defined in the Contract Type Config.

1. From **Setup**, in the **Quick Find** box, enter Electronic Signature Envelope.
2. Click **Electronic Signature Envelope Config**.
3. Click the dropdown and select **Edit**.
4. Enter these details:
    1. **Target Object Name**: <select your object>
    2. **Vendor**: DocuSign
    3. Activate **Expiration Enabled** and set the **Expiration Period** and **Expiration Warning Period**.
    4. Activate **Reminder Enabled** and set the **First Reminder Period** and **Reminder Interval Period**.
    5. Select **Vendor Default Notification Enabled**.
    6. Save your changes.