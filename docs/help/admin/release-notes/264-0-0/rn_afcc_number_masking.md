---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: debf2d203d1dce0845e26e54c0ee8105ec967168119e10fa58ad613085aeadb1
title: Control Outbound Number Availability and Protect Privacy with Number Masking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_afcc_number_masking.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_afcc_number_masking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22b2e8a5589e6cf9c8496a867b302cd87a8a66178f2c2988fd91349f092ad9c4
description: While procuring a number, Salesforce automatically marks numbers that support both inbound and outbound calling as available for outbound use, so admins can select them for Caller Line Identification (CLI) and outbound flows without manual setup. Turn on number masking to hide a number during outbound calls, protecting rep and customer privacy for compliance-sensitive scenarios.
products:
  - Cross Cloud
release: "264"
---
# Control Outbound Number Availability and Protect Privacy with Number Masking

While procuring a number, Salesforce automatically marks numbers that support both inbound and outbound calling as available for outbound use, so admins can select them for Caller Line Identification (CLI) and outbound flows without manual setup. Turn on number masking to hide a number during outbound calls, protecting rep and customer privacy for compliance-sensitive scenarios.

**Where:** This change is available in Salesforce orgs with this [telephony model](https://help.salesforce.com/s/articleView?id=service.voice_telephony_models.htm&language=en_US).

- Salesforce Voice (Native Telephony)

**How:** On the Number Details page, turn off outbound eligibility for a number if you don't want it available for CLI or outbound flows, or turn on Enable Masking to mask the number during outbound calls. If you turn off outbound eligibility on a number that's actively in use, you see a warning before the change takes effect.