---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba8842bcdcb398aa32acc8d5e73d3ac32a22c597e2a54aeea2e8754c547d4a0e
title: Port Multiple Voice Numbers in One Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_afcc_bulk_porting.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_afcc_bulk_porting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0db80ef6063cf37c80e59a3b2e287581ac3df77df17a206dbf8c42d88a58ca0
description: Port up to 100 voice numbers to your org in a single request instead of one at a time. Enter your numbers, upload a Letter of Authorization (LOA), and choose a Firm Order Commitment (FOC) date. Salesforce validates each number before it creates the request, so if some numbers fail, the rest continue to port.
products:
  - Cross Cloud
release: "264"
---
# Port Multiple Voice Numbers in One Request

Port up to 100 voice numbers to your org in a single request instead of one at a time. Enter your numbers, upload a Letter of Authorization (LOA), and choose a Firm Order Commitment (FOC) date. Salesforce validates each number before it creates the request, so if some numbers fail, the rest continue to port.

**Where:** This change is available in Salesforce orgs with this [telephony model](https://help.salesforce.com/s/articleView?id=service.voice_telephony_models.htm&language=en_US).

- Salesforce Voice (Native Telephony)

**Who:** To port numbers, you need the Agentforce Contact Center Admin (Salesforce Voice) permission set.

**How:** From Communication Channels, in the Number tab, go to the Port Numbers option. Select a country and number type, and enter your numbers. Salesforce validates each number and shows errors, such as an incorrect format, country, or number type, or a number that already exists. Then upload an LOA for the number type and set an FOC date at least 3 days out. The FOC date appears in your org's time zone. Review the numbers by carrier, along with your business details and FOC date, and then submit the request.

If a number doesn't sync after several automatic retries, Salesforce notifies you by email or in the UI so that you can re-upload it. Porting request, success, and failure emails list each number and its outcome, including partial failures.

#### See Also

- [_Salesforce Help_: Port Voice Numbers](https://help.salesforce.com/s/articleView?id=service.afcc_sv_port_number.htm&type=5&language=en_US)