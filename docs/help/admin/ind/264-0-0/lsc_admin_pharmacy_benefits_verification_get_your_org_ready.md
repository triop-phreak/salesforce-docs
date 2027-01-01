---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94bd14d66ade05cd6fe4dea7681c49b2a88b450eee3db9d123739f2de29126b7
title: Org Setup for Pharmacy Benefits Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_get_your_org_ready.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_get_your_org_ready.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13c3b951c56aefe0585161d5fbc52ecd6e569da51e8f9111c3a04124611fb708
description: Before you use Pharmacy Benefits Verification, you must prepare your org by completing tasks such as assigning permission sets to your users, configuring setup entities, enabling history tracking, and adding picklist values to certain objects.
products:
  - Life Sciences
release: "264"
---
# Org Setup for Pharmacy Benefits Verification

Before you use Pharmacy Benefits Verification, you must prepare your org by completing tasks such as assigning permission sets to your users, configuring setup entities, enabling history tracking, and adding picklist values to certain objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud, and Einstein GPT Platform and Einstein GPT Prompt Builder Add-On licenses</td></tr></tbody></table>

- **[Permission Sets for Pharmacy Benefits Verification Users](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_assign_permission_set.htm&release=264.0.0&type=5)**  
    To get started with Pharmacy Benefits Verification, assign the appropriate permission sets to your users.
- **[Field-Level Security Configuration for Pharmacy Benefits Verification](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_configure_field_level_security.htm&release=264.0.0&type=5)**  
    To verify pharmacy benefits, users need access to certain fields that aren’t available to them by default.
- **[Configure Care Limit Type](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_configure_care_limit_type.htm&release=264.0.0&type=5)**  
    To use Pharmacy Benefits Verification, you must define care limit types such as co-pay, co-insurance, and many more to determine the pharmacy benefits that are available to a patient.
- **[Configure Units of Measure](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_configure_unit_of_measure.htm&release=264.0.0&type=5)**  
    Configure the units of measure for the medications that a healthcare practitioner prescribes to a patient.
- **[Configure a Code Set](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_configure_codeset.htm&release=264.0.0&type=5)**  
    In pharmacy benefits verification, code sets define the metrics that explain the patients’ pharmacy benefits coverage status code. For example, covered, not covered, or covered with restrictions.
- **[Activate Picklist Value for Coverage Benefit](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_configure_picklist_field.htm&release=264.0.0&type=5)**  
    Activate the Pharmacy picklist value for all the pharmacy benefits verification requests.
- **[Enable History Tracking for Coverage Benefit Line Item](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_turn_on_coverage_benefit_item_limit_history_tracking.htm&release=264.0.0&type=5)**  
    To track the historical changes in pharmacy benefit item limits, enable history tracking for the Applied Limit field in the Coverage Benefit Line Item object.