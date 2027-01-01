---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58d7f31bb4d844f382a5ca5021a1d3e4b2158082f164a9a929a7761409678c71
title: Automate Hardware Return Reminders with Service-Level Agreements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_hw_return_sla.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_hw_return_sla.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12bd6aa23b7eb12dab32c0dd0cdf6d46f9fe695153180968c823f530be3525c7
description: Manage IT asset retrievals by setting up automated return schedules driven by service-level agreement (SLA) milestones. Send targeted notifications across channels to keep users informed until the hardware returns.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Automate Hardware Return Reminders with Service-Level Agreements

Manage IT asset retrievals by setting up automated return schedules driven by service-level agreement (SLA) milestones. Send targeted notifications across channels to keep users informed until the hardware returns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Service-Level Agreement Milestone Operations

SLAs evaluate milestones during each return lifecycle stage. They assess input states and run target operations until meeting exit criteria:

   
| SLA Stage | Entry Criteria | Exit Criteria | Automated Action |
| --- | --- | --- | --- |
| SLA 1: Return Initiation | Return Request Type = "Return Request" AND Status = "Draft" | Status updated to "New" | Sends an immediate warning notification containing embedded Unified Catalog links. |
| SLA 2: Return Completion | Status = "New" AND Return Pending | Status updated to "Completed" or "Return Received" | Dispatches recurring shipment or drop-off reminders to the user. |

## Workflow Rules and Escalations

- **Multichannel Reminders:** Deliver notifications through preferred communication channels, such as email and Slack, to fit seamlessly into user workflows.
- **Dynamic Customization:** Populate notification templates automatically by using merge fields for usernames, asset specifications, return instructions, and due dates.
- **Automatic Escalations:** Escalate return records automatically to the manager when users don’t return hardware within defined thresholds.
- **Automatic Termination:** Stop return reminders immediately when the associated Return Order (RO) or Service Request (SR) status changes to Completed or Canceled.