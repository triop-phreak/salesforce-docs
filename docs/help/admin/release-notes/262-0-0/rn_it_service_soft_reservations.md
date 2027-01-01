---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85236fca958bf509c964fb7b2f1c768341e1d57330482dd99fed352906f42b67
title: Prevent Inventory Stockouts with Soft Reservations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_it_service_soft_reservations.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_service_soft_reservations.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40acf61ab21e0e5a54e942bcf4585fa7008252cbbc63fb329f328b567e85c4e2
description: Reserve inventory for specific demand sources before a physical device is picked from the shelf. Soft reservations immediately decrease the available inventory count to prevent double-booking stock, providing granular visibility into your inventory state and improving fulfillment accuracy.
products:
  - Cross Cloud
release: "262"
---
# Prevent Inventory Stockouts with Soft Reservations

Reserve inventory for specific demand sources before a physical device is picked from the shelf. Soft reservations immediately decrease the available inventory count to prevent double-booking stock, providing granular visibility into your inventory state and improving fulfillment accuracy.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Agentforce IT Service.

**Why:** Eliminate the risk of promising the same hardware to multiple employees. By proactively blocking stock during the sourcing phase, you ensure that available counts remain accurate in real-time. This automation reduces fulfillment delays caused by unexpected stockouts and provides a more reliable audit trail of committed versus on-hand inventory.

**How:** To enable soft reservations, navigate to Setup and update the Product Item and Inventory Reservation objects. Then, configure your hardware sourcing flow to include the **Reserve Any Asset** selection logic.