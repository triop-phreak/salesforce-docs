---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ba1fc69b0a1d5a54b9c8d7c660cb4e8fd997781a4d3d9f16ed070865fdfd955
title: Request Software License Removal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_ntwrk_sftwr_lic_rmvl.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_ntwrk_sftwr_lic_rmvl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1da763b1bfb183d61c64e4e379c615908bd09f50a332dbed88ab378518bb4284
description: Deploy this template to provide employees with a standardized way to request the removal of a software license.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Software License Removal

Deploy this template to provide employees with a standardized way to request the removal of a software license.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Software Name: The name of the software application identified for license removal.
- User Email Address: The email address of the user whose software license is identified for removal.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note After manager approval, the flow removes the software license assignment from the specified user.

## Integration

This template uses a preconfigured Okta integration with a license management system in the fulfillment flow. To use this integration, configure your connector credentials. To learn more about this third-party connector, see [Okta Connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_okta.htm&type=5&language=en_US).