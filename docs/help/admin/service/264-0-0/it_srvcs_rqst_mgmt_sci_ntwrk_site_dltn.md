---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67b261b4ed543baa4609acedeaf8331e0c56a2fcfd154a03f4b3da47c75fa5ea
title: Request Site Deletion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_site_dltn.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_site_dltn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8ed76ec06a04e102af6665c50a30989bb7605ed018b399e0fca594cb1e2612e
description: Deploy this template to provide employees with a standardized way to request site deletion.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Site Deletion

Deploy this template to provide employees with a standardized way to request site deletion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Site Name: The name of the site identified for deletion.
- Business Justification: The business justification for the site deletion request.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note The flow routes the request for manager approval and, after approval, triggers an automated API call to delete the specified site.

## Integration

This template uses a preconfigured integration with a connector system. The integration performs the automated site deletion during fulfillment. To use this integration, configure your connector credentials.