---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 638dd3824ac5b000665e62eaba80218c5e8f418f3ba43733a220505dfb5234f9
title: Request Software Uninstallation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_app_sftwre_sw_uninstlltn.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_app_sftwre_sw_uninstlltn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 821076fb10c1e4306f37bbe3ac70258433e605b26ecc84402ae0ce0c32ca37d0
description: Deploy this template to provide employees with a standardized way to request software uninstallation on assigned devices.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Software Uninstallation

Deploy this template to provide employees with a standardized way to request software uninstallation on assigned devices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Software Name: The name of the software application to be uninstalled from the company-assigned device.
- Reason for Uninstallation: A brief explanation for the uninstallation request, such as a device upgrade, software replacement, or the application no longer being required.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.