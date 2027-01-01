---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c80b4cb36d6077d4b3053c4b84b7643d3fed9d9b7895487161fea10989f18b44
title: Report Application Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_rpt_app_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_rpt_app_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73364e928e4f250c8448c47b437024667bbd29ea3e7fa7d6c4ce21281e1aed96
description: Deploy this template to provide employees with a standardized way to report application issues.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Report Application Issues

Deploy this template to provide employees with a standardized way to report application issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates an incident record that captures essential user details for accurate and auditable fulfillment. Review what's included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Application Name: The name of the application experiencing issues.
- Issue Description: A detailed description of the reported issue.
- Impact: The level of business impact caused by the issue.
- Urgency: The level of urgency for resolving the reported issue.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template uses a preconfigured integration with identity management or endpoint management systems. The integration retrieves the list of applications assigned to the employee during intake. To use this integration, configure your system credentials.