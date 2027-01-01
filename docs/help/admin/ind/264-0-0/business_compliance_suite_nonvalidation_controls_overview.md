---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8dbaf587a51b4f45f8a18bcea8f50fd6fd3b57ff7bcd563d8ef54e9e6f31d948
title: Non-Validation Compliance Controls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_nonvalidation_controls_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_nonvalidation_controls_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccb8cff79f39026325460548442b2626672e3d964236901b097e0524744275e2
description: Non-validation compliance controls that a company uses to enforce compliance on their Salesforce and external processes. Track and log compliance by using non-validation compliance controls through the Compliance Logging API. Log compliance for your external business processes and Salesforce processes such as Action Plans, Integrated Onboarding, and Stage Management.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Non-Validation Compliance Controls

Non-validation compliance controls that a company uses to enforce compliance on their Salesforce and external processes. Track and log compliance by using non-validation compliance controls through the Compliance Logging API. Log compliance for your external business processes and Salesforce processes such as Action Plans, Integrated Onboarding, and Stage Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

Create non-validation compliance controls for Salesforce business processes and save the time to verify if your users completed the tasks.

Use the [Event Log (POST)](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_resources_log_event.htm) to log compliance check events for compliance controls.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_compliance_suite-264-0-0-production-enus/bad6cbd7-ce7a-4c6b-b683-769c72c9cf72/images/icon_example.png)

Example To verify a customer’s identity, financial advisors must complete an anti-money laundering (AML) and know your customer (KYC) reviews. Use action plans to define business process tasks, such as collecting client identification documents, verifying address, and screening customers against sanction lists and politically exposed persons (PEP) databases. To track compliance on the action plan, connect the action plan to the Compliance Logging API.

- **[Create a Non-Validation Compliance Control](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_nonvalidation_controls_setup.htm&release=264.0.0&type=5)**  
    The Control Manager creates non-validation compliance controls based on business needs. Non-validation compliance controls are descriptions of a company's Salesforce processes or external processes that users must follow.
- **[Update a Non-Validation Compliance Control](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_nonvalidation_controls_update.htm&release=264.0.0&type=5)**  
    The Control Manager updates the implementer type after the IT Admin configures the non-validation compliance controls based on business needs. Use the implementer type to track and report on the feature used to implement a compliance control version.