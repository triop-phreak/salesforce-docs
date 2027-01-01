---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 852b4b0008d9cccde2fa0bee76f45b15c6865aa5235d1aee764267f8d8a2298c
title: Add Pricing Elements to the Pricing Procedure for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_pricing_add_pricing_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_add_pricing_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c91e58accd04fff4b82a1d3dac3515f8129dad1e2381afb9730c23ebfdbe047b
description: Pricing elements are the building blocks of a pricing procedure. Add an element to create a step in the pricing procedure. Use the Pricing Setting, List Price, and Price Adjustment Matrix elements to form logical steps in the pricing procedure for Digital Lending.
products:
  - Financial Services
release: "264"
---
# Add Pricing Elements to the Pricing Procedure for Digital Origination for Lending

Pricing elements are the building blocks of a pricing procedure. Add an element to create a step in the pricing procedure. Use the Pricing Setting, List Price, and Price Adjustment Matrix elements to form logical steps in the pricing procedure for Digital Lending.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d165255e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165255e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165255e69 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165255e69 ">To create, read, update, and delete all design time pricing objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165255e69 ">Salesforce Pricing Design Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165255e69 ">To grant read access for all run-time pricing features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165255e69 ">Salesforce Pricing Run Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165255e69 ">To use Salesforce Pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165255e69 ">Salesforce Pricing preference</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165255e69 ">To use Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165255e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165255e69 ">To run Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165255e69 ">Rule Engine User</td>

          </tr>
        </tbody>
      </table>

1. To map the variables in a pricing procedure to context tags, create a [Pricing Setting](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_setting.htm&type=5&language=en_US) element. Use the chart to create the element.
    
     
    | Field | Value |
    | --- | --- |
    | Line Item | UniqueId |
    | Net Unit Price | Select a Value |
    | Subtotal | InterestRate |
2. To calculate the base price of a product based on the price type, create a [List Price](https://help.salesforce.com/s/articleView?id=ind.pricing_list_price.htm&type=5&language=en_US) element. Use the chart to create the element.
    
     
    | Field | Value |
    | --- | --- |
    | Lookup Table Details | ProductListRateDT |
    | Product | ProductId |
    | Quantity | Select a Value |
    | List Price Field | Constant\_UnitPrice\_ProductListRateDT\_LP |
    | List Price | InterestRate |
    | Subtotal | InterestRate |
3. To calculate the price of a product based on the discounts, create a [Price Adjustment Matrix](https://help.salesforce.com/s/articleView?id=ind.pricing_price_adjustment_matrix.htm&type=5&language=en_US) element. Use the chart to create the element.
    
     
    | Field | Value |
    | --- | --- |
    | Lookup Table Details | CreditScoreBasedAdjustmentDT |
    | Product | ProductId |
    | LowerBound | CreditScore |
    | UpperBound | CreditScore |
    | Adjustment Type Field | Constant\_AdjustmentType\_CreditScoreBaseAdjustment\_PAM |
    | Adjustment Value Field | Constant\_AdjustmentValue\_CreditScoreBaseAdjustment\_PAM |
    | Quantity | Select a quantity |
    | Input Unit Price | InterestRate |
    | Net Unit Price | InterestRate |
    | Subtotal | InterestRate |
4. To calculate the price of a product based on the discounts, create a second [Price Adjustment Matrix](https://help.salesforce.com/s/articleView?id=ind.pricing_price_adjustment_matrix.htm&type=5&language=en_US) element. Use the chart to create the element.
    
     
    | Field | Value |
    | --- | --- |
    | Lookup Table Details | CreditScoreBasedAdjustmentDT |
    | Term | Term |
    | Product | ProductId |
    | Adjustment Type Field | Constant\_AdjustmentType\_TermBasedAdjustmentDT\_PAM |
    | Adjustment Value Field | Constant\_AdjustmentValue\_TermBasedAdjustmentDT\_PAM |
    | Quantity | Select a quantity |
    | Input Unit Price | InterestRate |
    | Subtotal | InterestRate |
5. Save and activate the pricing procedure.

#### See Also

- [_Salesforce Help_: List Price](https://help.salesforce.com/s/articleView?id=ind.pricing_list_price.htm&type=5&language=en_US)
- [_Salesforce Help_: Price Adjustment Matrix](https://help.salesforce.com/s/articleView?id=ind.pricing_price_adjustment_matrix.htm&type=5&language=en_US)
- [_Salesforce Help_: Pricing Setting](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_setting.htm&type=5&language=en_US)