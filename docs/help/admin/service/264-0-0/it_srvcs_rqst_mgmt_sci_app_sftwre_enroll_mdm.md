---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 181a21e7564a8b4cb3ba5736ee0cd85dcc8919b7fa1f3401f7258413c0e712db
title: Enroll Device for MDM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_app_sftwre_enroll_mdm.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_app_sftwre_enroll_mdm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f13e8589a59036e998ff2dd7f5f6dd481fb8a9cbd1a3fa9e7db2be65432b9823
description: Deploy this template to provide employees with a standardized way to request for device enrollment for Mobile Device Management (MDM).
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Enroll Device for MDM

Deploy this template to provide employees with a standardized way to request for device enrollment for Mobile Device Management (MDM).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Device ID: The unique identifier for the hardware device that requires enrollment into MDM.
- Operating System: The specific software platform running on the device, such as Android or iOS.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.