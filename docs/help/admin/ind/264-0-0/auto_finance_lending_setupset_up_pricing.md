---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 718037b6299c65080390ef07ce1b6a76d9f3c5fdcd4395f20433a3282ff5efa4
title: Pricing for Vehicle and Asset Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_setupset_up_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setupset_up_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c5592c03d5b80621d7d86cd5ff300b297a915ef94b8144e45db73e6286cd8b9
description: Configure fees, interest rates, and repayment terms for loans and leases. Set up a pricing procedure to dynamically calculate the interest rate for estimated offers.
products:
  - Automotive
release: "264"
---
# Pricing for Vehicle and Asset Lending

Configure fees, interest rates, and repayment terms for loans and leases. Set up a pricing procedure to dynamically calculate the interest rate for estimated offers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

- **[Add Product List Rates for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_product_list_rates.htm&release=264.0.0&type=5)**  
    Create product list rates and relate them to financial products such as vehicle loans and leases. The list rates are used to calculate the interest rate on a loan or lease.
- **[Add Product Fees for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_product_fees.htm&release=264.0.0&type=5)**  
    Create fees and relate them to financial products such as vehicle loans and leases. Fees can be of multiple types, such as late payment fees, prepayment penalty, and origination fees. During application intake, a customer or an agent can view the applicable fees on the FAQ tab of a product.
- **[Clone a Context Definition for Vehicle and Asset Lending Proposals](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_context_definition_pricing.htm&release=264.0.0&type=5)**  
    When customers or agents use the intake guided flow to submit an application for a loan or a lease, they are shown the estimated monthly payment, interest rate, and repayment term based on the information they provide. Use the predefined LendingProductProposalContext definition and its context mapping in a pricing procedure that dynamically calculates the interest rate for a proposal. The context definition nodes represent the typical proposal attributes such as stage, term, interest rate, validity, and amount. The context mapping maps the attributes to the fields of the Application Form Product Proposal object which stores the proposal details.
- **[Create a Decision Table for Vehicle and Asset Lending Proposals](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_decision_table_pricing.htm&release=264.0.0&type=5)**  
    Use products as input and get the list rate as output for each financial product such as a vehicle loan or lease. Create a decision table that can be used in a pricing procedure to dynamically get the interest rates for a loan or lease.
- **[Create a Pricing Procedure for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_pricing_procedure.htm&release=264.0.0&type=5)**  
    Create a pricing procedure that uses the decision table and context definition to determine the interest rates of vehicle loans and leases. These interest rates are used to calculate the offers presented to applicants during the application intake process.
- **[Extend the Pricing Procedure for Vehicle and Asset Lending with Adjustments](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_add_price_adjustments.htm&release=264.0.0&type=5)**  
    Calculate offers for vehicle loans and leases based on interest rates that are dynamically adjusted based on the credit score of the applicant and the repayment term selected by the applicant. For example, the interest rate for a vehicle loan is adjusted to a lower percentage when the credit score of the applicant is higher than 750 and the repayment term is 36 months.