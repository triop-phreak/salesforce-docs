---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ba455df1d811b84cb267e8f8d91ddf214e1bb7cc9fe61fa22df44631901a4ad
title: Request User Removal from Active Directory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_usr_rmvl_ad.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_usr_rmvl_ad.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d3054bd5a6768d00a38c7fdedb55f6804f597b1c01d52971f5e0242b9bc0bd8
description: Deploy this template to provide managers with a standardized way to request the removal of a direct report from Active Directory.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request User Removal from Active Directory

Deploy this template to provide managers with a standardized way to request the removal of a direct report from Active Directory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the manager:

- User Email: The email address of the direct report for removal from Active Directory.
- Business Justification: The business justification for the removal request.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note The flow routes the request for manager approval and, after approval, triggers an automated API call to remove the user from Active Directory.

## Integration

This template uses a preconfigured integration with Active Directory or an identity management system. The integration retrieves the list of managed users during intake and performs the automated user removal during fulfillment. To use this integration, configure your system credentials.