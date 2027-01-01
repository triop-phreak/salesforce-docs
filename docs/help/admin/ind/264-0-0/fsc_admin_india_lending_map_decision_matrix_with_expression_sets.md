---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cc538aece0f7aa1ff17c75fef880db0df76f1d8807dae00f481c13eb90ae00f
title: Decision Matrices and Expression Sets for Digital Lending—India
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_map_decision_matrix_with_expression_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_map_decision_matrix_with_expression_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3dfeb1f2ee97679687b031d6478f0789e0e0e7758b64222ad4caa91ecb6aedb
description: Use the Business Rules Engine to automate the decision-making process when you onboard and evaluate a loan applicant.
products:
  - Financial Services
release: "264"
---
# Decision Matrices and Expression Sets for Digital Lending—India

Use the Business Rules Engine to automate the decision-making process when you onboard and evaluate a loan applicant.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Decision matrices and expression sets are key components in the Business Rules Engine. Decision matrices are lookup tables that contain user-defined input and output columns. The engine takes in inputs and then looks up the appropriate outputs. When an expression set calls a decision matrix, the engine locates the table row that matches the input values and returns the output value for that row.

When you enable the sample Digital India—Lending app, you can access four prebuilt expression templates. Use these templates to automate decision-making processes, such as categorize risk profiles, determine maximum eligible loan amounts for secured and unsecured loans, and present relevant offers.

- **[Decision Matrices for Digital Lending—India](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_create_decision_matrices.htm&release=264.0.0&type=5)**  
    To automate certain decision-making processes in the loan origination lifecycle, set up decision matrices and reference them from an expression set.
- **[Expression Set Templates for Digital lending—India](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_activate_expression_set_templates.htm&release=264.0.0&type=5)**  
    To automate certain decision-making processes in the loan origination lifecycle, Digital Lending—India provides prebuilt expression set templates. Build expression sets from these templates and add the needed decision matrix and map its input and output variables in the expression set.
- **[Set Up Decision Matrices to Determine the Risk Category for a Party Profile](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_decision_matrices_to_determine_risk_category_party_profile.htm&release=264.0.0&type=5)**  
    Set up decision matrices and then build an expression set to automate the calculation of a risk category of a party profile associated with a loan applicant.
- **[Set Up Decision Matrices to Determine the Maximum Eligible Amount for a Secured Loan](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_decision_matrices_to_determine_maximum_eligible_amount_for_secured_loan.htm&release=264.0.0&type=5)**  
    Set up decision matrices and then build an expression set to automate the calculation of the maximum eligible amount for a secured loan.
- **[Set Up Decision Matrices to Determine the Maximum Eligible Amount for an Unsecured Loan](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_decision_matrices_to_determine_maximum_eligible_amount_for_unsecured_loan.htm&release=264.0.0&type=5)**  
    Set up decision matrices and then build an expression set to automate the calculation of the maximum eligible amount for a secured loan.
- **[Set Up Decision Matrices to Determine Offer Rates for a Loan](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_decision_matrices_to_determine_offer_rates_loan.htm&release=264.0.0&type=5)**  
    Set up decision matrices and then build an expression set to automate the process of identifying and presenting loan offers that are best suited for a loan applicant.