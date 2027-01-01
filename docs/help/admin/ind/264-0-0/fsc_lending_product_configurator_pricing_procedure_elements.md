---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 356d96767d0401d3ede89d5abed988c8a1c6560b2602e79b56a9b048ae2a0279
title: Add Pricing Elements to the Pricing Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_product_configurator_pricing_procedure_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_product_configurator_pricing_procedure_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22b6ec44a0e3fe8cb1c01dd1a2d0f9f2ea1933c4bb524a6e44cc818156b3cfa1
description: Pricing elements are the building blocks of a pricing procedure. Add an element to create a step in the pricing procedure. Use the Pricing Setting, List Price, and Price Adjustment Matrix elements to form logical steps in the pricing procedure for Digital Lending.
products:
  - Financial Services
release: "264"
---
# Add Pricing Elements to the Pricing Procedure

Pricing elements are the building blocks of a pricing procedure. Add an element to create a step in the pricing procedure. Use the Pricing Setting, List Price, and Price Adjustment Matrix elements to form logical steps in the pricing procedure for Digital Lending.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80826e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80826e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80826e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80826e69 ">To configure Product Configurator for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80826e69 ">
              <p>Omnistudio Admin</p>
              <p>AND</p>
              <p>Product Catalog Management
                Designer</p>
              <p>AND</p>
              <p>Rule Engine Designer permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce
                Pricing Design Time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80826e69 ">To use Product Configurator for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80826e69 ">
              <p>Omnistudio User</p>
              <p>AND</p>
              <p>Product Catalog Management
                Viewer</p>
              <p>AND</p>
              <p>Rule Engine Runtime</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Run
                Time</p>
            </td>

          </tr>
        </tbody>
      </table>

1. To map the variables in a pricing procedure to context tags, create a [Pricing Setting](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_setting.htm&type=5&language=en_US) element. Use the chart to create the element.
    
     
    | Field | Value |
    | --- | --- |
    | Line Item | ProductId |
    | Net Unit Price | Select a Value |
    | Subtotal | AFPPInterestRate |
2. To calculate the base price of a product based on the price type, create a [List Price](https://help.salesforce.com/s/articleView?id=ind.pricing_list_price.htm&type=5&language=en_US) element. Use the chart to create the element.
    
     
    | Field | Value |
    | --- | --- |
    | Lookup Table Details | ProductListRateDT |
    | Product | ProductId |
    | Quantity | Select a Value |
    | List Price Field | Constant\_UnitPrice\_ProductListRateDT\_LP |
    | List Price | AFPPInterestRate |
    | Subtotal | AFPPInterestRate |
3. To calculate the price of a product based on credit score, create a [List Container](https://help.salesforce.com/s/articleView?id=ind.pricing_list_group_list_operation.htm&type=5&language=en_US). Then add [List Operation](https://help.salesforce.com/s/articleView?id=ind.pricing_list_group_list_operation.htm&type=5&language=en_US), [Formula Based Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_formula_based_pricing.htm&type=5&language=en_US), and [Price Adjustment Matrix](https://help.salesforce.com/s/articleView?id=ind.pricing_price_adjustment_matrix.htm&type=5&language=en_US) elements to the list container.
    1. Use the chart to create the list operation element.
        
         
        | Field | Value |
        | --- | --- |
        | Filter Condition Requirements | All Conditions Are Met (AND) |
        | Resource | AttributeName |
        | Operator | Equals |
        | Value | CreditScoreConstant |
    2. Use the chart to create the formula-based pricing element.
        
         
        | Field | Value |
        | --- | --- |
        | Calculation Formula | VALUE (AttributeValue) |
        | Output Variable | AttributeValueAsNumber |
    3. Use the chart to create the price adjustment matrix element.
        
         
        | Field | Value |
        | --- | --- |
        | Lookup Table Details | CreditScoreBasedAdjustment |
        | Product | ProductId |
        | LowerBound | AttributeValueAsNumber |
        | UpperBound | AttributeValueAsNumber |
        | Adjustment Type Field | Constant\_AdjustmentType\_CreditScoreBaseAdjustment\_PAM |
        | Adjustment Value Field | Constant\_AdjustmentValue\_CreditScoreBaseAdjustment\_PAM |
        | Quantity | Select a quantity. |
        | Net Unit Price | AFPPInterestRate |
        | Subtotal | InterestRate |
4. To calculate the price of a product based on loan term, create a [List Container](https://help.salesforce.com/s/articleView?id=ind.pricing_list_group_list_operation.htm&type=5&language=en_US). Then add [List Operation](https://help.salesforce.com/s/articleView?id=ind.pricing_list_group_list_operation.htm&type=5&language=en_US), [Formula Based Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_formula_based_pricing.htm&type=5&language=en_US), and [Price Adjustment Matrix](https://help.salesforce.com/s/articleView?id=ind.pricing_price_adjustment_matrix.htm&type=5&language=en_US) elements to the list container.
    1. Use the chart to create the list operation element.
        
         
        | Field | Value |
        | --- | --- |
        | Filter Condition Requirements | All Conditions Are Met (AND) |
        | Resource | AttributeName |
        | Operator | Equals |
        | Value | LoanTermConstant |
    2. Use the chart to create the formula-based pricing element.
        
         
        | Field | Value |
        | --- | --- |
        | Calculation Formula | VALUE (AttributeValue) |
        | Output Variable | AttributeValueAsNumber |
    3. Use the chart to create the price adjustment matrix element.
        
         
        | Field | Value |
        | --- | --- |
        | Lookup Table Details | TermBasedAdjustmentDT |
        | Product | ProductId |
        | Term | AttributeValueAsNumber |
        | Adjustment Type Field | Constant\_AdjustmentType\_TermBasedAdjustmentDT\_PAM |
        | Adjustment Value Field | Constant\_AdjustmentValue\_TermBasedAdjustmentDT\_PAM |
        | Quantity | Select a quantity. |
        | Net Unit Price | AFPPInterestRate |
        | Subtotal | AFPPInterestRate |
5. Save and activate the pricing procedure.