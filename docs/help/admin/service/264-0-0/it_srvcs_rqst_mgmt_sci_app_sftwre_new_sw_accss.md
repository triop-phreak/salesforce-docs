---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e08d3091793888928b1af43b43c3a7195f014f064db148a691aa3898e4725c90
title: Request New Software Access (with Okta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_sci_app_sftwre_new_sw_accss.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_sci_app_sftwre_new_sw_accss.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e19b4666240365958d09dd510e04d0f657ed6ae89bea8f333f38093189d814b6
description: Deploy this template to provide employees with a standardized way to request for new software access.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request New Software Access (with Okta)

Deploy this template to provide employees with a standardized way to request for new software access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

This template creates a service request record that captures essential user details for accurate and auditable fulfillment. Review what’s included with the template.

## Intake Attributes

The intake form for this template captures these details from the employee:

- Software Name: The name of the software application for which access is requested.
- Business Justification: A brief explanation of why the software access is necessary for the employee’s role, project, or task.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note The intake flow for this service process includes a preconfigured integration with Okta to fetch a list of preapproved software available for the user to request.

## Automated Fulfillment

This service process includes a fulfillment flow that automatically processes the service request. You can extend this flow in Flow Builder to include custom logic, such as automated manager approvals or inventory checks.

## Integration

This template uses a preconfigured integration with Okta in the fulfillment flow. To use this integration, ensure your Okta credentials are configured. To learn more about this third-party connector, see [Okta Connector](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_okta.htm&type=5&language=en_US).