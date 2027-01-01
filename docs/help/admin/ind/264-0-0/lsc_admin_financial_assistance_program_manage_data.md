---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6788fa55ad2c2753a3cff7698b84d8d9231a23ba281f8d53881daf72e478a8a0
title: Data Management for Financial Assistance Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_manage_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_manage_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58888489b425af56adeea5977c5d8ea85fa6937b39342bff7a158d0d67794628
description: To help your users get the most out of Financial Assistance Programs, configure your org with the necessary data.
products:
  - Life Sciences
release: "264"
---
# Data Management for Financial Assistance Program

To help your users get the most out of Financial Assistance Programs, configure your org with the necessary data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

- **[Create a Person Account](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_person_account.htm&release=264.0.0&type=5)**  
    Before you set up a care program enrollee record, create a person account record.
- **[Create a Care Program](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_care_program.htm&release=264.0.0&type=5)**  
    Create a care program record with a program name and start date to serve as the top-level container that groups enrollees, products, and assistance for a financial assistance program.
- **[Create Care Program Enrollee](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_care_program_enrollee.htm&release=264.0.0&type=5)**  
    Create a Care Program Enrollee for the financial assistance program. You can create a care program enrollee directly from the Care Program Enrollee object or from the Care Program Enrollee Product object.
- **[Create a Product](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_product.htm&release=264.0.0&type=5)**  
    Create an active product record to represent a medication or item covered by the care program, so that it's available for enrollment and coverage benefits.
- **[Create a Care Program Product](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_care_program_product.htm&release=264.0.0&type=5)**  
    Create a care program product that associates a specific product with a care program so you can offer it through the financial assistance program.
- **[Create a Financial Assistance Program](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_program.htm&release=264.0.0&type=5)**  
    Create a financial assistance program record and set its start date, appeal limit, and program type, such as Copay, Patient Assistance Program, or Quick Start.
- **[Create a Care Program Enrollee Product](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_care_program_enrollee_product.htm&release=264.0.0&type=5)**  
    Create a care program enrollee product for the care program enrollee. You can create a care program enrollee product directly from the Care Program Enrollee Product object or from the Care Program Enrollee object.
- **[Create a Care Program Assistance](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_care_program_assistance.htm&release=264.0.0&type=5)**  
    Create a care program assistance record that ties a care program, care program product, and program together to track the assistance given to a care program enrollee.
- **[Create a Purchaser Plan](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_purchaser_plan.htm&release=264.0.0&type=5)**  
    Create a purchaser plan that defines the plan dates and plan type, such as PPO, HMO, or Workers Comp, for the financial assistance program.
- **[Create a Member Plan](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_member_plan.htm&release=264.0.0&type=5)**  
    Create a member plan record that enrolls a member in a purchaser plan, and set its coverage dates and whether it's the member's primary or secondary plan.
- **[Create Program Recommendation Rules](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_program_recommendation_rule.htm&release=264.0.0&type=5)**  
    Create program recommendation rule records for the financial assistance program recommendation and eligibility. For example, create `Insulin Financial Assistance Rule - Eligibility` and `Insulin Financial Assistance Rule - Recommendation` for the Insulin programs.
- **[Create a Medication](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_medication.htm&release=264.0.0&type=5)**  
    Create a medication record that links a product to a prescription period so it's available to the financial assistance program.
- **[Create a Medication Request](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_medication_request.htm&release=264.0.0&type=5)**  
    Create a medication request for the financial assistance program.
- **[Create a Care Benefit Verify Request](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_cbvr.htm&release=264.0.0&type=5)**  
    Care Benefit Verify Request represents the request of verification of benefits for the financial assistance program.
- **[Create a Coverage Benefit](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_coverage_benefit.htm&release=264.0.0&type=5)**  
    Create a coverage benefit record that links a member and their member plan to a care benefit verify request, so the program can track the benefits verified for the member.
- **[Create a Coverage Benefit Item](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_coverage_benefit_item.htm&release=264.0.0&type=5)**  
    Create a coverage benefit item record that ties a specific member and coverage benefit together, so you can define the individual benefits that a coverage benefit provides.
- **[Create a Benefit Type](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_benefit_type.htm&release=264.0.0&type=5)**  
    Create a benefit type that sets the process type and monetary type used to classify benefits in the financial assistance program.
- **[Create a Coverage Benefit Item Limit](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_coverage_benefit_item_limit.htm&release=264.0.0&type=5)**  
    Create a coverage benefit item limit record to set the care limit type and applied limit, such as a Copay amount, for a coverage benefit item.
- **[Create a Benefit](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_benefit.htm&release=264.0.0&type=5)**  
    Create a benefit that defines the benefit type, enrollee amount and transaction limits, payout frequency, and active dates for the financial assistance program.