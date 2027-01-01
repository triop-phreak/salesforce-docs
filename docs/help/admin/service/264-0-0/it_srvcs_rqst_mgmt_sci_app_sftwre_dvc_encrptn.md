---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8638f86432840b51410a8fb67cba9a7967512ad09d0d86e90ecee4de507615ef
title: Request Device Encryption Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_app_sftwre_dvc_encrptn.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_app_sftwre_dvc_encrptn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42b9678b6431154343be53169ce2ec73382ea25b8cac581ccd19a55a760b03f5
description: Deploy this template to provide employees with a standardized way to request for support related to device encryption setup, verification, and issue reporting.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Device Encryption Support

Deploy this template to provide employees with a standardized way to request for support related to device encryption setup, verification, and issue reporting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Encryption Request Details: A description of the requirements or issues details for device encryption setup, verification, or troubleshooting.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.