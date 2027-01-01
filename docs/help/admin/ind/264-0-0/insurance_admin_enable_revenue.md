---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e41d962cd82e5da0f30e26f71f9fdf1be4c075737874dc14a21a78f9831803be
title: Enable Revenue Settings for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_enable_revenue.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_enable_revenue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9df7ec7fa7700343dcf567446a32aa9a0e11284cda6b9a92b8bcaffd24d8ecf9
description: Digital Insurance works with Revenue Cloud to manage products and other tasks. Before you can use Insurance products, pricing, and rules to create quotes and manage policies, you must enable some Revenue Cloud settings.
products:
  - Insurance
release: "264"
---
# Enable Revenue Settings for Insurance

Digital Insurance works with Revenue Cloud to manage products and other tasks. Before you can use Insurance products, pricing, and rules to create quotes and manage policies, you must enable some Revenue Cloud settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87364e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87364e71 ">To work with configuration rules and constraints with Constraints Engine: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87364e71 ">
              <p style="margin-bottom:0;">Product Configurator</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87364e71 ">To work with the Product and Price Configuration API:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87364e71 ">ProductAndPriceConfiguration API</td>

          </tr>
        </tbody>
      </table>

1. Set up quotes.
    1. From Setup, in the Quick Find box, enter Quotes Settings, and then select **Quotes Settings**.
    2. In Quotes Settings, select **Create Quotes Without a Related Opportunity**.
2. Set up orders.
    1. From Setup, in the Quick Find box, enter Order Settings, and then select **Order Settings**.
    2. Select **Enable Orders**.
    3. Select **Enable Negative Quantity**.
    4. Select **Enable Zero Quantity**.
    5. Select **Enable Enhanced Commerce Orders**.
3. Set up Revenue Settings.
    1. From Setup, in the Quick Find box, enter Revenue Settings, and then select **Revenue Settings**.
    2. Select**Enable Revenue Cloud Features**.
    3. Enable **Add Estimated Taxes to Quotes and Orders**.
    4. Enable Product Configurator: Select **Configure Products at Runtime**.
    5. Enable **Transaction processing for quotes and orders**.
4. Using Salesforce Workbench or your preferred REST client, POST the following payload to `/services/data/v63.0/tooling/sobjects/TransactionProcessingType`:
    
    ```
    { 
        "SaveType": "Standard", 
        "Description": "Add a description here",    
        "DeveloperName": "AddYourOwnType",
        "MasterLabel": "Add a Label",
        "RuleEngine": "StandardConfigurator" 
    }
    ```
    
    Choose your own values for the Description, DeveloperName, and MasterLabel fields. You use the MasterLabel to refer to the pricing procedure when setting up a quote’s transaction type.