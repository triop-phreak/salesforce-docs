---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e03a33e1bfe0568b04fe0c70dceac92ecf9c9c1e700f82d0d7ce2b30fa925e6
title: Create an Integration Definition for Product Images
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_create_integration_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_create_integration_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 087c066064ef86ce4a2e65bdb68736fd65b59f67ddb311c0af4d5c73992429ba
description: Before you use the Convert Product Image to Base64 flow, create and compile the Apex provider class, then create the integration definition. The action resolves the named credential by matching its configured URL with Display URL.
products:
  - Life Sciences
release: "264"
---
# Create an Integration Definition for Product Images

Before you use the Convert Product Image to Base64 flow, create and compile the Apex provider class, then create the integration definition. The action resolves the named credential by matching its configured URL with Display URL.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82809e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82809e66 ">To create an integration definition for product images:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82809e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. Create the Apex provider class.
    
    1. From Setup, in the Quick Find box, enter Apex Classes, and then select **Apex Classes**.
    2. Click **New**.
    3. Paste the sample ImageToBase64ConversionService Apex code, and then click **Save**. See [Sample Code to Create an Apex Provider Class](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_apex_provider_class.htm&release=264.0.0&type=5 "Here is a sample code to create the Apex provider class for converting a product image to Base64.").
    4. Confirm that the class saves and compiles successfully.
    
    After you create and compile the Apex provider class, `ImageToBase64ConversionService` appears in the Apex / Provider Class dropdown when you create an integration definition.
2. Create an integration definition.
    1. From Setup, in the Quick Find box, find and select **Integration Definitions**.
    2. Click **New**.
    3. For Developer Name, enter ImageToBase64ConversionID.
    4. For Label, enter Image To Base64 Conversion.
    5. Select **Active**.
    6. For Type, select **Apex**.
    7. For Apex / Provider Class, select **ImageToBase64ConversionService**.
    8. Save your changes.

- **[Sample Code to Create an Apex Provider Class](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_apex_provider_class.htm&release=264.0.0&type=5)**  
    Here is a sample code to create the Apex provider class for converting a product image to Base64.