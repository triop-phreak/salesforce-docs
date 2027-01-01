---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40ef6e6622a056b664a8bcae59d2ca25f3d12583ecee3dfee8ee8325af324298
title: Migrate Fulfillment Assets from Time-Agnostic to Time-Aware
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_time_aware_fulfillment_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_time_aware_fulfillment_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efc42a51ba48b9760c7d92757516df9325a6531f71bbd038f8fb3b7316719e53
description: Attribute values of Fulfillment Asset (FA) records created before time-awareness reflect only the most recent assetization state and not the values that were in effect during each asset state period in the past. When you submit an Amend, Renew, or Cancel order on these assets, decomposition can derive the wrong fulfillment order line item action for the affected period. Also, the resulting fulfillment asset state period (FASP) values can be incorrect.
products:
  - Revenue Cloud
release: "264"
---
# Migrate Fulfillment Assets from Time-Agnostic to Time-Aware

Attribute values of Fulfillment Asset (FA) records created before time-awareness reflect only the most recent assetization state and not the values that were in effect during each asset state period in the past. When you submit an Amend, Renew, or Cancel order on these assets, decomposition can derive the wrong fulfillment order line item action for the affected period. Also, the resulting fulfillment asset state period (FASP) values can be incorrect.

To fix this issue, manually create the missing state period data for each affected fulfillment asset before turning on time-awareness:

1. Identify the FA records created before time-awareness was enabled. Look for records whose quantity or attribute values change over time.
2. For each FA record, create an FASP record with the configuration for every state change, with the correct start date, end date, and quantity for that period.
3. For each FASP record, create the corresponding FASP attribute records that capture the attribute key-value pairs in effect during that period.

#### See Also

- [Turn On Time-Awareness](https://help.salesforce.com/s/articleView?id=ind.dro_time_aware_fulfillment_enable.htm&release=264.0.0&type=5 "Dynamic Revenue Orchestrator (DRO) supports both time-agnostic and time-aware data. During decomposition and assetization, time-awareness evaluates timelines to identify changes in fulfillment asset quantities and attributes over time.")