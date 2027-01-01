---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93ac4f7e32b4cb227c62862f3716f2330123942bf425761faa29d5632d298163
title: Capture Recovery Costs with Repossession Item Cost and Cost Books
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_auto_capture_recovery_costs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_capture_recovery_costs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e90601ce4b50c7e5c51d8569f6f335bde6c7d150e6f4dbfea7edde2205e3ff21
description: Track the full cost of recovering an asset. Add a Repossession Item Cost record, break the cost into line items, and get an auto-calculated total per repossession item.
products:
  - Cross Cloud
release: "264"
---
# Capture Recovery Costs with Repossession Item Cost and Cost Books

Track the full cost of recovering an asset. Add a Repossession Item Cost record, break the cost into line items, and get an auto-calculated total per repossession item.

Add a Repossession Item Cost record with a name, cost book, type, and status, then break the cost into line items — for example, a transport cost line against the standard cost book. The total cost is auto-calculated from the cost split, giving your team an itemized view of recovery expense per repossession item.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Automotive Cloud and the Collections and Recovery capability.

**Who:** Assign the Industries Repossession Management permission set to record recovery costs in the Repossession Console.

**How:** On the vehicle, select Add Repossession Item Cost, enter the cost header and cost book, add cost line items (name, type, cost-book entry, product, and cost), and save.