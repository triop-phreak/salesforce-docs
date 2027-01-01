---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 476f21a1d3680ecde03086e0d4986e8e34ff030a7b9079ea98810dc0a79f2924
title: Adjust AC Temperature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_fclts_ac_temp.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_fclts_ac_temp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f91f88efe19576bb400b83d6daeb30b403556cdd892411c319ec5217b9ab9e43
description: Deploy this template to provide employees with a standardized way to request AC temperature adjustments across locations.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Adjust AC Temperature

Deploy this template to provide employees with a standardized way to request AC temperature adjustments across locations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- City: The specific city location of the office where the temperature adjustment is requested.
- Building Name: The name of the building where the user is currently located.
- Floor Number: The specific floor within the building that requires a temperature change.
- Desk Number: The user's desk number to pinpoint the exact zone for temperature change.
- Desired Temperature: The specific target temperature requested by the user for their workspace.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.