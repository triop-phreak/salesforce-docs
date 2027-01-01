---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7efaffc8894ca682e5003541ca0b22c967ed1457e6466898ee21870b13e5910b
title: Request Visitor Pass
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_visitor_pass.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_visitor_pass.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52555b015d09a5525d11364e628f1f8be06eb7995d3bd6f44c836891d94cfe71
description: Deploy this template to provide employees with a standardized way to request a visitor pass.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Visitor Pass

Deploy this template to provide employees with a standardized way to request a visitor pass.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Visitor Name: The full name of the visitor.
- Visitor Email Address: The email address of the visitor.
- Arrival Date and Time: The date and time of the scheduled arrival.
- Service Location: The building location for the visitor pass request.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

## Integration

This template uses a preconfigured integration with a visitor management or facility access system. The integration performs the automated visitor registration during fulfillment. To use this integration, configure your visitor management system credentials.