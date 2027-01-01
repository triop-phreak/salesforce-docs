---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d565b62d17d3be5d5d8c9de8d735ec3d2ac4a2edc77581d0b4e4ae062b05da1f
title: Turn On Price Impacting and Hidden for Credit Score Attribute
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_product_configurator_price_credit_score_price_impacting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_product_configurator_price_credit_score_price_impacting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50b2dc1e42a27f02415f6b7a3812f1f588a5a96627dfebcb7a672e0e4930535d
description: Set a credit score attribute definition to dictate the price of a product and hide the attribute from the applicants at run time. Hide the credit score attribute so that the applicant can't input a credit score value. Retrieve the applicant's credit score from the party credit profile object on the DigitalLendingProductConfigurator Omniscript.
products:
  - Financial Services
release: "264"
---
# Turn On Price Impacting and Hidden for Credit Score Attribute

Set a credit score attribute definition to dictate the price of a product and hide the attribute from the applicants at run time. Hide the credit score attribute so that the applicant can't input a credit score value. Retrieve the applicant's credit score from the party credit profile object on the DigitalLendingProductConfigurator Omniscript.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100632e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100632e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100632e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100632e69 ">To configure Product Configurator for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100632e69 ">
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100632e69 ">To use Product Configurator for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100632e69 ">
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

1. From the App Launcher select **Product Catalog Management**, then click **Product Classification**.
2. Click the product you created in Create Personal Loans Product Classification for Digital Lending.
    
    For example, Personal Loan.
3. Click the **Attributes** tab.
4. Edit Credit Score.
5. Select **Is Price Impacting**.
6. Select **Is Hidden**.
7. Save your changes.