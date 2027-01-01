---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93135e019b9c68241d14138c82a57475d7064725473e1f66723f552713364ffe
title: Propensity to Buy Template (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_predictive_model_template_propensity_to_buy.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive_model_template_propensity_to_buy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be39db67e5ac404aad0a9bb2d3c46e5565848ff01898879b1931567d599500d1
description: The Propensity to Buy template establishes a starting point for predicting which customer will buy a product or product category within a particular time frame. The template preconfigures model details, prediction inputs, and selects an algorithm. To align the model with your data, customize default variables and set a prediction window—the number of days used to calculate the purchase likelihood. After model training, Model Builder generates purchase likelihood scores on your records so you can identify high-value customer segments and drive targeted marketing campaigns.
products:
  - Data 360
release: "264"
---
# Propensity to Buy Template (Beta)

The Propensity to Buy template establishes a starting point for predicting which customer will buy a product or product category within a particular time frame. The template preconfigures model details, prediction inputs, and selects an algorithm. To align the model with your data, customize default variables and set a prediction window—the number of days used to calculate the purchase likelihood. After model training, Model Builder generates purchase likelihood scores on your records so you can identify high-value customer segments and drive targeted marketing campaigns.

## Required Objects and Fields

To use the template and train your model successfully, map these data model objects (DMOs) and fields. Other fields are optional but can improve predictions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d201782e42">Data Model Object (DMO)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d201782e45">Fields</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d201782e42 ">Individual (<samp class="parmname">ssot__Individual__dlm</samp>)</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d201782e45 ">
              <ul>
                <li>ID (<samp class="parmname">ssot__Id__c</samp>) </li>

                <li>First Name (<samp class="parmname">ssot__FirstName__c</samp>) </li>

                <li>Created Date <samp class="parmname">(ssot__CreatedDate__c</samp>)</li>

                <li>Gender (<samp class="parmname">ssot__GenderId__c</samp>)</li>

                <li>Yearly Income Range (<samp class="parmname">ssot__YearlyIncomeRangeId__c</samp>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d201782e42 ">Contact Address (<samp class="parmname">ssot__ContactPointAddress__dlm</samp>)</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d201782e45 ">
              <ul>
                <li>ID (<samp class="parmname">ssot__Id__c</samp>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d201782e42 ">Product (<samp class="parmname">ssot__GoodsProduct__dlm</samp>)</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d201782e45 ">
              <ul>
                <li>ID (<samp class="parmname">ssot__Id__c</samp>)</li>

                <li>Name (<samp class="parmname">ssot__Name__c</samp>)</li>

                <li>Primary Product Category
                  (<samp class="parmname">ssot__PrimaryProductCategory__c</samp>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d201782e42 ">Product Category (<samp class="parmname">ssot__ProductCategory__dlm</samp>)</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d201782e45 ">
              <ul>
                <li>ID (<samp class="parmname">ssot__Id__c</samp>)Name
                  (<samp class="parmname">ssot__Name__c</samp>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d201782e42 ">Sales Order Product (<samp class="parmname">ssot__SalesOrderProduct__dlm</samp>)</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d201782e45 ">
              <ul>
                <li>ID (<samp class="parmname">ssot__Id__c</samp>)</li>

                <li>Sales Order (<samp class="parmname">ssot__SalesOrderId__c)</samp></li>

                <li>Product (<samp class="parmname">ssot__ProductId__c</samp>)</li>

                <li>Total Line Amount (<samp class="parmname">ssot__TotalLineAmount__c</samp>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d201782e42 ">Product Browse Engagement
              (<samp class="parmname">ssot__ProductBrowseEngagement__dlm</samp>)</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d201782e45 ">
              <ul>
                <li>ID (<samp class="parmname">ssot__Id__c</samp>)</li>

                <li>Individual (<samp class="parmname">ssot__IndividualId__c</samp>)</li>

                <li>Engagement Date &amp; Time
                  (<samp class="parmname">ssot__EngagementDateTm__c</samp>)</li>

                <li>Product ID (<samp class="parmname">ssot__ProductId__c</samp>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d201782e42 ">Sales Order (<samp class="parmname">ssot__SalesOrder__dlm</samp>)</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d201782e45 ">
              <ul>
                <li>ID (<samp class="parmname">ssot__Id__c</samp>)</li>

                <li>Sold To Customer ID (<samp class="parmname">ssot__SoldToCustomerId__</samp>)</li>

                <li>Purchase Order Date (<samp class="parmname">ssot__PurchaseOrderDate__c</samp>)</li>

                <li>Grand Total Amount (<samp class="parmname">ssot__GrandTotalAmount__</samp>)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d201782e42 ">Shopping Cart Engagement
              (<samp class="parmname">ssot__ShoppingCartEngagement__dlm</samp>)</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d201782e45 ">
              <ul>
                <li>ID (<samp class="parmname">ssot__Id__c</samp>)</li>

                <li>Individual (<samp class="parmname">ssot__IndividualId__c</samp>)</li>

                <li>Engagement Date &amp; Time
                  (<samp class="parmname">ssot__EngagementDateTm__c</samp>)</li>

                <li>Product ID (<samp class="parmname">ssot__ProductId__c</samp>)</li>

                <li>Shopping Cart Event Type ID
                  (<samp class="parmname">ssot__ShoppingCartEventTypeId__c</samp>)</li>

                <li>Product Quantity (<samp class="parmname">ssot__ProductQuantity__c</samp>)</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

- **[Configure a Propensity to Buy Template (Beta)](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive_model_configure_propensity_to_buy.htm&release=264.0.0&type=5)**  
    Configure the Propensity to Buy (beta) template to automatically create the data transforms, output data model objects, and predictive model required to generate propensity scores. Query the scores to assess a customer's likelihood of making a purchase within your specified prediction window.