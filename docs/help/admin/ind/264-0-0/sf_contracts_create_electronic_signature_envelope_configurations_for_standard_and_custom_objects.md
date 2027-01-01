---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c266398dc6f37574672f42efdd0303b4484d428f517e74c5365d13275b7484b9
title: Create Electronic Signature Envelope Configurations for Standard and Custom Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_electronic_signature_envelope_configurations_for_standard_and_custom_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_electronic_signature_envelope_configurations_for_standard_and_custom_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1753797fa0904530055c6118b19d21945c852602f512eba28a2dcd13baaac2da
description: You can create default reminders and expiration timeframes for envelopes submitted for e-signature from the Electronic Signature Envelop Config.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create Electronic Signature Envelope Configurations for Standard and Custom Objects

You can create default reminders and expiration timeframes for envelopes submitted for e-signature from the Electronic Signature Envelop Config.

This setting is applicable for standard and custom objects.

1. From **Setup**, in the **Quick Find** box, enter Electronic Signature Envelope.
2. Click **Electronic Signature Envelope Config**.
3. Click **New**.
4. Enter these details for your object:
    1. **Target Object Name**: Select your object.
    2. **Vendor**: DocuSign
    3. Activate **Expiration Enabled** and set the **Expiration Period** and **Expiration Warning Period**.
    4. Activate **Reminder Enabled** and set the **First Reminder Period** and **Reminder Interval Period**.
    5. Select **Vendor Default Notification Enabled**.
    6. Save your changes.