---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65cf1d494188d4a2f0d28ced0de0f237dc4790cd2eb25c0f68c1c30a2788c272
title: Report Internal Application Issues
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_rpt_int_app_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_rpt_int_app_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50c7e1ab3a54057b63801ea2c066e326a66831e1033eb742fc045d6cb95548cd
description: Deploy this template to provide employees with a standardized way to report technical issues with internal applications.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Report Internal Application Issues

Deploy this template to provide employees with a standardized way to report technical issues with internal applications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates an incident record that captures essential user details for accurate and auditable fulfillment. Review what's included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Issue Description: A detailed description of the reported internal application issue.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note The flow triages the request and routes it to the appropriate technical team.

## Integration

This template uses preconfigured integrations with application monitoring and incident management systems in the fulfillment flow. Use Flow Builder to configure these integrations to match how your organization tracks and assigns issues.