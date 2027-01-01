---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20fb29d1d15ac947646619764a1b1d3c85e271556cb6007f1ffdeb647e071b7a
title: Set Up Pharmacy Benefits Verification Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_set_up_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_set_up_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64033bfc360d4e4114cdde614be587fb3b2e4bdacaa1ef6c1fc887753a81d7c0
description: Enable your patient service representatives to initiate an electronic verification request on behalf of a care program enrollee. Learn how the salesforce flow updates an electronic verification request status to time out. Understand the prerequisites before making any customizations to this flow.
products:
  - Life Sciences
release: "264"
---
# Set Up Pharmacy Benefits Verification Flows

Enable your patient service representatives to initiate an electronic verification request on behalf of a care program enrollee. Learn how the salesforce flow updates an electronic verification request status to time out. Understand the prerequisites before making any customizations to this flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

- **[Pharmacy Benefits Verification Flow Template](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_flows.htm&release=264.0.0&type=5)**  
    Pharmacy Benefits Verification ships a flow template that you must clone and activate to update the care benefit verify request status.
- **[Clone and Activate the Pharmacy Benefits Verification Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_clone_activate_flow.htm&release=264.0.0&type=5)**  
    Streamline the process of updating the status of an electronic benefits verification request by cloning and activating the verification flow by using the Update Care Benefit Verify Request Status flow template.
- **[Customize the Request Timeout](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_customize_timeout.htm&release=264.0.0&type=5)**  
    Each electronic verification request gets timed out after three hours of waiting for a response from the last modified date of a care benefit verification request. You can customize the request timeout based on your business needs.