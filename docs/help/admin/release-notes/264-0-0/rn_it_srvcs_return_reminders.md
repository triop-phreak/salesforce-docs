---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 629bf015c1b94534499f848aec46c85bf0bad87c2f63e8c1627f041327727622
title: Reduce Asset Shrinkage with Automated Return Reminders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_it_srvcs_return_reminders.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_return_reminders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 757b94fa898419938b89f53f23bac3ea610a037fb86d2b32dc6803642645a357
description: Make sure that employees complete asset returns on time with automated reminder notifications. When you initiate a reclaim, the system creates a draft service request. It sends configurable email or Slack reminders until the employee confirms their shipping address and returns the asset. Service level agreements (SLAs) drive the reminder cadence and escalate to the employee's manager or HR contact when thresholds are breached.
products:
  - Cross Cloud
release: "264"
---
# Reduce Asset Shrinkage with Automated Return Reminders

Make sure that employees complete asset returns on time with automated reminder notifications. When you initiate a reclaim, the system creates a draft service request. It sends configurable email or Slack reminders until the employee confirms their shipping address and returns the asset. Service level agreements (SLAs) drive the reminder cadence and escalate to the employee's manager or HR contact when thresholds are breached.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with the IT Service add-on.

**Why:** Asset shrinkage occurs when employees don't return hardware during offboarding or refresh cycles. Previously, reclaim initiation sent a single email with no follow-up mechanism or trackable record. When you initiate a reclaim, the system creates a service request in Draft status. This Draft status gives you immediate visibility into which employees haven't responded. Asset managers can track pending returns on a dashboard. Service request SLAs trigger while the request stays in Draft status, sending reminders until the employee submits shipping details. Return order SLAs trigger after the request moves to New status, sending reminders until the employee ships or drops off the device. Deduplication logic prevents duplicate requests if you click **Send** multiple times, and asset managers can cancel abandoned Draft service requests to halt the SLA and prevent infinite reminder loops.

**How:** To set the reminder cadence, configure the default notification templates and SLAs for both service requests and return orders.