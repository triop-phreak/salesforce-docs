---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f07354a5dfa4713ff668ea48632ab9112c2b3b58412a46156bdb905f6b66233
title: Asset Reclamation Lifecycle and Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_reclaim_lifecycle.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_reclaim_lifecycle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 901230a8f43e5252f644dd9ea2bff6be94ee8dd19a3b98d3f913a317d920e896
description: Learn how Service Level Agreements (SLAs) track and escalate hardware return milestones across the asset lifecycle. Review recommended practices for integrating HR event triggers and tagging bulk requests for campaign tracking.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Asset Reclamation Lifecycle and Best Practices

Learn how Service Level Agreements (SLAs) track and escalate hardware return milestones across the asset lifecycle. Review recommended practices for integrating HR event triggers and tagging bulk requests for campaign tracking.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

## Service Level Agreement Governance and Escalations

Service Level Agreements (SLAs) monitor key phases of the asset lifecycle:

- **Draft Status SLA**: Triggers automated reminders through Slack and email notifications if an employee doesn't complete the intake form within the warning threshold. Continued non-compliance escalates the task to the employee's direct manager.
- **Transit State SLA**: Tracks the physical return journey until stockroom personnel receive the hardware and mark the order status complete.

## Operational Best Practices

- **HR Integration:** Link reclamation workflows to external HR event triggers (such as Workday termination events). This integration creates service requests immediately and preserves employee contact details before network access deactivation.
- **Campaign Tracking:** Associate bulk reclamation requests with an overarching **Campaign** tag to turn on dashboard reporting on exit waves.