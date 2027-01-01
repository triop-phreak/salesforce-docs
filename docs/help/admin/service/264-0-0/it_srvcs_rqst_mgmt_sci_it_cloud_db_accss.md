---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46de7c2f7d43759a63e9db0db2fdde36859d1bd414aaa4814671c28cce2e27bc
title: Request Database Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_it_cloud_db_accss.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_it_cloud_db_accss.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 816aeacaee0a1136f4e3754c5712e59af95e742d6644c51856ebf06f1918810e
description: Deploy this template to provide employees with a standardized way to request database access.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Database Access

Deploy this template to provide employees with a standardized way to request database access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Database Name: The name of the database for which access is requested.
- Environment: The specific environment, such as Production, Development, or QA, where the database is located.
- Access Type: The level or type of database access required (such as Read-Only or Read/Write).
- Business Justification: A brief explanation of why the database access is necessary for the employee’s role or project.

## Manual Fulfillment

This service process routes the request for manual fulfillment to the IT team. You can build a flow in Flow Builder to include custom logic, such as manager approvals or automated fulfillment.

## Integration

This template doesn't include any preconfigured integrations for intake or fulfillment. Use Flow Builder to create custom flows with connectors that define how the request is captured and fulfilled.