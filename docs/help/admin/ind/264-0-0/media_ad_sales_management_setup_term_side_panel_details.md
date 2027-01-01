---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8e69b1deb64c410f24561b2e45e9f3ef664796f815826bc493d48f18821e859
title: Configure Side Panel Line Item Details for Term-Based Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_term_side_panel_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_term_side_panel_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0db80829d181ec88d992be24001e186bad679e354f1c7c797aae9db3beaec8e
description: Configure the side panel so that sales reps see the right information for a term-based product's line item. Set the fields on the Line Item Details tab, such as start date, subscription term, and billing frequency, and use the Attributes tab to show the product's attributes.
products:
  - Media
release: "264"
---
# Configure Side Panel Line Item Details for Term-Based Products

Configure the side panel so that sales reps see the right information for a term-based product's line item. Set the fields on the Line Item Details tab, such as start date, subscription term, and billing frequency, and use the Attributes tab to show the product's attributes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109750e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109750e38 ">To create an ad availability view configuration record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109750e38 ">Media Cloud Designer</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Ad Availability View Configurations**.
2. On the ad availability view configurations records page, click **New**.
3. Create a record with these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d109750e83-option" id="d109750e87">Configuration Type</th><td style="vertical-align:top;" headers="d109750e83-desc d109750e87">Tab</td></tr><tr class=""><th style="vertical-align:top;" headers="d109750e83-option" id="d109750e96">Is Active</th><td style="vertical-align:top;" headers="d109750e83-desc d109750e96">Yes</td></tr><tr class=""><th style="vertical-align:top;" headers="d109750e83-option" id="d109750e105">Media Type</th><td style="vertical-align:top;" headers="d109750e83-desc d109750e105">Subscription Services</td></tr><tr class=""><th style="vertical-align:top;" headers="d109750e83-option" id="d109750e114">Configuration Key</th><td style="vertical-align:top;" headers="d109750e83-desc d109750e114">sidepanel-lineitemdetails</td></tr></tbody></table>
4. Add the configuration value as shown in this sample snippet:
    
    ```json
    {
      "tabsData": {
        "content": [
          {
            "section": {
              "label": "Product",
              "isVisible": true,
              "key": "Product",
              "isCollapsed": false,
              "fields": [
                {
                  "entityName": "QuoteLineItem",
                  "fieldApiName": "Product2.Family",
                  "isReadOnly": true,
                  "datatype": "String"
                },
                {
                  "entityName": "QuoteLineItem",
                  "fieldApiName": "Product2.Name",
                  "isReadOnly": true,
                  "datatype": "String"
                },
                {
                  "entityName": "QuoteLineItem",
                  "fieldApiName": "Product2.Description",
                  "isReadOnly": true,
                  "datatype": "String"
                },
                {
                  "entityName": "QuoteLineItem",
                  "fieldApiName": "StartDate",
                  "isReadOnly": false,
                  "datatype": "Date",
                  "mappedContextAttributeName": "StartDate"
                },
                {
                  "entityName": "QuoteLineItem",
                  "fieldApiName": "StartTime",
                  "isReadOnly": false,
                  "datatype": "Time",
                  "mappedContextAttributeName": "StartTime"
                },
                {
                  "entityName": "QuoteLineItem",
                  "fieldApiName": "EndDate",
                  "isReadOnly": false,
                  "datatype": "Date",
                  "mappedContextAttributeName": "EndDate"
                },
                {
                  "entityName": "QuoteLineItem",
                  "fieldApiName": "EndTime",
                  "isReadOnly": false,
                  "datatype": "Time",
                  "mappedContextAttributeName": "EndTime"
                }
              ]
            }
          },
          {
            "section": {
              "label": "Pricing",
              "isVisible": true,
              "key": "Pricing",
              "isCollapsed": false,
              "fields": [
                {
                  "entityName": "QuoteLineItem",
                  "fieldApiName": "Quantity",
                  "isReadOnly": false,
                  "isRequired": true,
                  "datatype": "Double",
                  "mappedContextAttributeName": "Quantity"
                },
                {
                  "entityName": "QuoteLineItem",
                  "fieldApiName": "NetUnitPrice",
                  "isReadOnly": true,
                  "isRequired": true,
                  "datatype": "Currency"
                },
                {
                  "entityName": "QuoteLineItem",
                  "fieldApiName": "StartDate",
                  "isReadOnly": false,
                  "isRequired": true,
                  "datatype": "Date",
                  "mappedContextAttributeName": "StartDate"
                },
                {
                  "entityName": "QuoteLineItem",
                  "fieldApiName": "SubscriptionTerm",
                  "isReadOnly": false,
                  "isRequired": false,
                  "datatype": "Double",
                  "mappedContextAttributeName": "SubscriptionTerm"
                },
               {
                  "entityName": "QuoteLineItem",
                  "fieldApiName": "PricingTermCount",
                  "isReadOnly": true,
                  "isRequired": false,
                  "datatype": "Double"
                },
               {
                  "entityName": "QuoteLineItem",
                  "fieldApiName": "PricingTerm",
                  "isReadOnly": true,
                  "isRequired": true,
                  "datatype": "Double"
                },
               {
                  "entityName": "QuoteLineItem",
                  "fieldApiName": "PricingTermUnit",
                  "isReadOnly": true,
                  "isRequired": true,
                  "datatype": "String"
                },
                {
                  "entityName": "QuoteLineItem",
                  "fieldApiName": "BillingFrequency",
                  "isReadOnly": true,
                  "isRequired": true,
                  "datatype": "Picklist"
                },
                {
                  "entityName": "QuoteLineItem",
                  "fieldApiName": "NetTotalPrice",
                  "isReadOnly": true,
                  "isRequired": true,
                  "datatype": "Currency"
                },
                {
                  "entityName": "AdQuoteLine",
                  "fieldApiName": "Budget",
                  "isReadOnly": true,
                  "isRequired": true,
                  "datatype": "Currency",
                  "mappedContextAttributeName": "Budget"
                }
              ]
            }
          }
        ]
      }
    }
    ```
5. Save your changes.