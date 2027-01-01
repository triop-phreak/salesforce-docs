---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 013841081c74c3a07045744cf8cdb91aa72a5e17d89462bff049b7f16791cd80
title: Billing for Telephony Minutes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_billing_telephony_minutes.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_billing_telephony_minutes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29ef702f7e8e1022a524e097f4e52ffc05aa754994ff1037d585dc3d2c90bfdb
description: Amazon Connect offers both Direct Inward Dial (DID) and toll-free phone numbers. DID and toll-free phone numbers are charged on a per-day basis.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Billing for Telephony Minutes

Amazon Connect offers both Direct Inward Dial (DID) and toll-free phone numbers. DID and toll-free phone numbers are charged on a per-day basis.

This article applies to:

- Salesforce Voice with Amazon Connect

A per-second charge (with a minimum of 60 seconds) applies for any calls based on the type of phone number for inbound calls and the destination of outbound calls.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note Telephony charges differ for inbound versus outbound calls. For inbound, cost depends on the type of phone number used, such as direct inward dial (DID) or toll free. For outbound, the destination location impacts the cost. Additionally, cost depends on the AWS region. See [Amazon Connect Global Telephony pricing](https://aws.amazon.com/products/connect/customer/pricing/appendix/#Global_Telephony) for details.