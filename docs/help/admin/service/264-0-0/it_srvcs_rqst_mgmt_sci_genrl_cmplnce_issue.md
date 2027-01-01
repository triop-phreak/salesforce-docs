---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 485357e5e24eb5103dea8a4330158efeaa931da24735ee83803a1366a6c01068
title: Report Compliance Issue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_genrl_cmplnce_issue.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_genrl_cmplnce_issue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2260dc13a8906473ef53f49b64e9b62571e9667973b9ec0ff17a998f740d2e2c
description: Deploy this template to provide employees with a standardized way for reporting potential compliance issues.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Report Compliance Issue

Deploy this template to provide employees with a standardized way for reporting potential compliance issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Issue Details: A detailed description of the potential compliance issue.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.