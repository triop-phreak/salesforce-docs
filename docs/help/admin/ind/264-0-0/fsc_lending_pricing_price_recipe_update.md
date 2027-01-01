---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bc80b0e92de1a46ba0ca8c44c15387187627e7a960b4105c76e33c524e4169d
title: Update the Price Recipe for NGPDefaultRecipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_pricing_price_recipe_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_pricing_price_recipe_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a66ed1182d4bb92d8703e328eb978e932d783bddc2d1e946ff7fb8676192ab9
description: Update pricing recipes and associate data from selected Digital Lending objects with lookup tables. Salesforce Pricing gives users a predefined pricing recipe along with standard lookup tables used to create pricing procedures. Add the ProductListRateDT, CreditScoreBasedAdjustmentDT, and TermBasedAdjustmentDT lookup tables to the NGPDefaultRecipe pricing recipe.
products:
  - Financial Services
release: "264"
---
# Update the Price Recipe for NGPDefaultRecipe

Update pricing recipes and associate data from selected Digital Lending objects with lookup tables. Salesforce Pricing gives users a predefined pricing recipe along with standard lookup tables used to create pricing procedures. Add the ProductListRateDT, CreditScoreBasedAdjustmentDT, and TermBasedAdjustmentDT lookup tables to the NGPDefaultRecipe pricing recipe.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d184601e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184601e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184601e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184601e69 ">To create, read, update, and delete all design time pricing objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184601e69 ">Salesforce Pricing Design Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184601e69 ">To grant read access for all run time pricing features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184601e69 ">Salesforce Pricing Run Time</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184601e69 ">To use Salesforce Pricing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184601e69 ">Salesforce Pricing preference</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184601e69 ">To use Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184601e69 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d184601e69 ">To run Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d184601e69 ">Rule Engine User</td>

          </tr>
        </tbody>
      </table>

1. In Setup, look for and select select **Pricing Recipes**.
2. Click **NGPDefaultRecipe**.
3. Click **Price Adjustment Matrix**.
4. Click **Modify**.
5. Update the Price Adjustment Matrix for CreditScoreBasedAdjustmentDT and TermBasedAdjustmentDT based on these details.
    
         
    | Select | Lookup Table Name | Type | Pricing Component Type | Adjustment​Value | Adjustment​Type |
    | --- | --- | --- | --- | --- | --- |
    | Click plus icon | CreditScoreBased​AdjustmentDT | Decision Table | Custom Discount | Tier Value | Tier Type |
    | Click plus icon | TermBased​AdjustmentDT | Decision Table | Custom Discount | Tier Value | Tier Type |
6. Update the Price Adjustment Matrix for ProductListRateDT based on these details.
    
        
    | Select | Lookup Table Name | Type | Pricing Component Type | Unitprice |
    | --- | --- | --- | --- | --- |
    | Click plus icon | ProductList​RateDT | Decision Table | List Price | ListRate |
7. Save your changes.