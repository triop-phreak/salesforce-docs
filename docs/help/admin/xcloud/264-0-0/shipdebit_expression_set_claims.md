---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce56a31f861d0c5406f6e5dfdbb34e342738bd39f7f5c62b0dab7849f73aca28
title: Expression Set Templates for Ship and Debit Claim Processing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shipdebit_expression_set_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_expression_set_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c6171239ff96e4ac2987971d9158aa2f5d8ae1302c8ee19c11e512bcd13b4ee
description: Create a scalable process to validate ship and debit claims and to calculate payouts by using a Business Rules Engine. A Business Rules Engine is a suite of features that helps you automate complex decision-making. Ship and Debit Process Management includes preconfigured expression sets, which are read-only templates containing rules for processing ship and debit claims.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Expression Set Templates for Ship and Debit Claim Processing

Create a scalable process to validate ship and debit claims and to calculate payouts by using a Business Rules Engine. A Business Rules Engine is a suite of features that helps you automate complex decision-making. Ship and Debit Process Management includes preconfigured expression sets, which are read-only templates containing rules for processing ship and debit claims.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> Editions with the Channel Revenue Management add on</td></tr></tbody></table>

You can save and use the preconfigured expression set template as-is or customize it to suit your process requirements. You can invoke these expression sets from Flow and OmniStudio. Also, you can use Decision Explainer with Business Rules Engine to provide explanations for the results of steps in an expression set.

If you’ve implemented Channel Partner Inventory Tracking to track your partners’ unsold inventory, then you can use the Validate Ship and Debit Claim with Partner Inventory expression set to validate their ship and debit claims. In all other cases, you can use the Validate and Calculate Rebate Claim and Claim Aggregate expression set.

- **[Validate and Calculate Rebate Claim and Claim Aggregate](https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_bre.htm&release=264.0.0&type=5)**  
    The Validate and Calculate Rebate Claim and Claim Aggregate expression set performs a series of validation checks on ship and debit claims, including verifying claim quantities, sales prices, member eligibility, and other key details.
- **[Validate Ship and Debit Claim with Partner Inventory](https://help.salesforce.com/s/articleView?id=xcloud.shipdebit_exp_set_partner_inventory.htm&release=264.0.0&type=5)**  
    The Validate Ship and Debit Claim with Partner Inventory expression set validates ship and debit claims processed based on partner unsold inventory levels. It verifies claim quantities, member eligibility, claim dates, and other key details. This expression set is invoked in the Process Ship and Debit Claim flow template.