---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74d4efd158651d4008c68dc2df9a7d97f737db97428986f127696776ebf6a830
title: Track Appointment API Usage with Digital Wallet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_health_appointment_management_digital_wallet.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_health_appointment_management_digital_wallet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 114fa93b296a74a968d578daabcf261613863cbb7f2b9b15dd7cba7a2b5449e4
description: See how autonomous agents consume your Intelligent Appointment Management APIs. When an Agentforce agent books, cancels, updates, or searches for appointments, slots, or resources through Connect REST APIs, Digital Wallet meters the usage as part of the Flex Credits card. Track your agent API consumption in your Digital Wallet dashboards, where the system aggregates usage by type. Metering runs in the background with no impact on API performance or reliability and excludes patient data from usage events. Digital Wallet meters only autonomous agents (Einstein Service Agent users) and excludes standard user calls.
products:
  - Cross Cloud
release: "264"
---
# Track Appointment API Usage with Digital Wallet

See how autonomous agents consume your Intelligent Appointment Management APIs. When an Agentforce agent books, cancels, updates, or searches for appointments, slots, or resources through Connect REST APIs, Digital Wallet meters the usage as part of the Flex Credits card. Track your agent API consumption in your Digital Wallet dashboards, where the system aggregates usage by type. Metering runs in the background with no impact on API performance or reliability and excludes patient data from usage events. Digital Wallet meters only autonomous agents (Einstein Service Agent users) and excludes standard user calls.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with the Health cloud and Data cloud add-on licenses.

**How:** No additional configuration is required. Digital Wallet automatically meters usage for the Book Appointment, Cancel Appointment, Update Appointment, Get Slots, and Get Resources APIs.

#### See Also

- [_Salesforce Help:_ Digital Wallet for Appointent Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_digital_wallet.htm&language=en_US)