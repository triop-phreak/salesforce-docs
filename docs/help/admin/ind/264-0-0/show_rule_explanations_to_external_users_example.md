---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d34e7b1ef2fe007b145272e6ee8ac39e0fcae0aaaffa699d2d364771ef40a6d
title: Show Rule Explanations to Users (Example)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/show_rule_explanations_to_external_users_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.show_rule_explanations_to_external_users_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2218e560435d391348c670c423f7bce4f56d7d2623dbd354ae715f71f7e69d4d
description: This example shows how you can configure an expression set version to show step-result explanations to external users. The example also shows how to preview the explanations that your users see.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Show Rule Explanations to Users (Example)

This example shows how you can configure an expression set version to show step-result explanations to external users. The example also shows how to preview the explanations that your users see.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for Industries clouds that have Business Rules Engine and Decision Explainer enabled</td></tr></tbody></table>

To encourage higher education among adults, a university offers a 20% discount on base fees to people over 45 who have a minimum grade point average (GPA) of 3.

You create an expression set that checks the eligibility of the student based on the age and GPA. The expression set returns the discounted fees if the student is eligible. You select the explainability message templates for the steps for which you want to show explanations to users. You then simulate the expression set and preview how your external users see the explanations.

1. Create an expression set version and define these variables and constants:
    
    Variables and Constants    
    | Resource Name | Resource Type | Data Type | Initial Value |
    | --- | --- | --- | --- |
    | Birthdate | Variable | Date | — |
    | Age | Variable | Number | — |
    | GPA | Variable | Number | — |
    | DiscountedFees | Variable | Currency | — |
    | BaseFees | Constant | Currency | 40,000 |
    | EligibleDiscount | Constant | Percent | 20 |
2. Add these steps to the expression set version:
    1. Calculation: To calculate the age of the student based on the birth date that the student enters.
        
        ![Calculation step to calculate age.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/calculate_age.png)
    2. Conditional Group: A condition that checks whether the student is above 45 and has a minimum GPA of 3.
    3. Calculation: A calculation inside the conditional group. The calculation runs only if the condition evaluates to true. The calculation provides the final discounted fees.
        
        ![Conditional group to evaluate eligibility condition and calculate discounted fees if the condition is met.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/evaluate_discount_calculate_fee.png)
3. Select the condition step, and then select the relevant explainability message templates that provide the explanations for when the condition is met (Passed) and isn’t met (Failed).
    
    Explainability Message Templates Selected   
    | Template Name | Template Message | Template Usage Scenario |
    | --- | --- | --- |
    | DiscountEligible | Based on your age and GPA, you’re eligible for a 20% discount on the base fees. | Condition result is Passed |
    | DiscountNotEligible | You don't meet the eligibility criteria for a fee discount. To be eligible for the discount, your age must be at least 45, and have a minimum GPA of 3. | Condition result is Failed |
4. Simulate the version to test whether everything works as expected by using these sample input values:
    
    - Age: 50
    - GPA: 3.5
    
    ![Simulation sample inputs.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/simulation_inputs_example.png)
5. As expected, your simulation results show that the input values that you entered qualify for a discounted fee.
    
    ![Simulation result internal view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/simulation_result_des.png)
6. To preview how your viewers see the explanation that you added to the condition step, click ![More options icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/simulation_view_actions.png), and then select **Concise View**.
    
    ![external view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/external_view.png)