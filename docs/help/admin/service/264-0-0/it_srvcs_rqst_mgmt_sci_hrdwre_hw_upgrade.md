---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ced668ecd4441469f6cf5ae134cc57b686ff8a812518de34103d5f8607bdfe4
title: Request Laptop Hardware Upgrade
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_hrdwre_hw_upgrade.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_hrdwre_hw_upgrade.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce87f223f91a7cff91dc253b0d97817ce0c63d184894108507402e3c6aef328a
description: Deploy this template to provide employees with a standardized way to request laptop hardware modifications, such as RAM or disk upgrades.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Laptop Hardware Upgrade

Deploy this template to provide employees with a standardized way to request laptop hardware modifications, such as RAM or disk upgrades.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Component to Upgrade: The specific component to upgrade, such as RAM, Disk Size, or Other.
- New RAM Capacity: The desired capacity for the RAM upgrade.
- New Disk Size: The desired size for the disk upgrade.
- Other Upgrade Requirements: Other requirements for the hardware upgrade.
- Required By Date: The date the hardware upgrade is required by.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.