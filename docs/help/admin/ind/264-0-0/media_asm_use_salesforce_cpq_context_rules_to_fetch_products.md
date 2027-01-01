---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5acfc8d84fe40284c06a2f9a73538af60579b4491bd013c643ac038da877eb96
title: Use Salesforce CPQ Context Rules to Fetch Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_use_salesforce_cpq_context_rules_to_fetch_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_use_salesforce_cpq_context_rules_to_fetch_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bd097ed421ec6fbde42fdaf900a83a5137d720a34cac4ee2b30913c695d1ead
description: Salesforce CPQ's context rules are used to retrieve Digital media products. To enable context rules to fetch digital media products, you must create a data mapper, configure an integration procedure, and then ensure that the isProductFetchServerEnabled custom setting is configured.
products:
  - Media
release: "264"
---
# Use Salesforce CPQ Context Rules to Fetch Products

Salesforce CPQ's context rules are used to retrieve Digital media products. To enable context rules to fetch digital media products, you must create a data mapper, configure an integration procedure, and then ensure that the isProductFetchServerEnabled custom setting is configured.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features: | MediaCloudPlus Runtime |
| To create, read, update, and delete Flexcards: | Omnistudio Admin |

To use the context rules, you must use ‌server-side mode. The cache mode doesn’t support context rules.

1. Create an Omnistudio Data Mapper Transform with these details:
    
    - Name: FilterQualifiedProducts
    - Interface Type: Transform
    - Input Type: JSON
    - Output Type: JSON
    
    See [Create an Omnistudio Data Mapper Transform](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_dataraptor_transform_46591.htm&language=en_US) if you are working with Omnistudio or [Create an Omnistudio Data Mapper Transform](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_dataraptor_transform.htm&language=en_US) in Omnistudio for Managed Packages if you are using Omnistudio for Managed Packages.
2. Add these formulas in the specified sequence:
    
      
    | Sequence Number | Formula | Formula Result Path |
    | --- | --- | --- |
    | 1 | LIST(%GetCartProducts:messages%) | Messages |
    | 2 | FILTER(LIST(%GetCartProducts:records%), 'category == "Qualified"') | FilteredProductsList |
    | 3 | IF(ISBLANK(FilteredProductsList),0,LISTSIZE(FilteredProductsList)) | TotalQualifiedProducts |
    | 4 | %GetCartProducts:totalSize% - TotalQualifiedProducts | TotalDisqualifiedProducts |
    
    See [Use Formulas in Omnistudio Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_use_formulas_in_dataraptors_47540.htm&language=en_US) if you are working with Omnistudio or [Use Formulas in Omnistudio Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_use_formulas_in_dataraptors.htm&language=en_US) in Omnistudio for Managed Packages if you are using Omnistudio for Managed Packages.
3. Map the result of each formula to the output structure:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86014e279">Input JSON Path</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86014e282">Output JSON Path</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86014e285">Output Data Type</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Input JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d86014e279 ">Messages</td>

                <td data-label="Output JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d86014e282 ">GetCartProductsFiltered:messages</td>

                <td data-label="Output Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86014e285 ">List&lt;Map&gt;</td>

              </tr>
              <tr class="">
                <td data-label="Input JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d86014e279 ">FilteredProductsList</td>

                <td data-label="Output JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d86014e282 ">GetCartProductsFiltered:records</td>

                <td data-label="Output Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d86014e285 ">List&lt;Map&gt;</td>

              </tr>
              <tr class="">
                <td data-label="Input JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d86014e279 ">TotalDisqualifiedProducts</td>

                <td data-label="Output JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d86014e282 ">GetCartProductsFiltered:totalDisqualifiedProducts</td>

                <td data-label="Output Data Type" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d86014e285 ">N/A</td>

              </tr>
              <tr class="">
                <td data-label="Input JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d86014e279 ">TotalQualifiedProducts</td>

                <td data-label="Output JSON Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d86014e282 ">GetCartProductsFiltered:totalSize</td>

              </tr>
            </tbody>
          </table>
    
    See [Use Formulas in Omnistudio Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_use_formulas_in_dataraptors_47540.htm&language=en_US) if you are working with Omnistudio or [Use Formulas in Omnistudio Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_use_formulas_in_dataraptors.htm&language=en_US) in Omnistudio for Managed Packages if you are using Omnistudio for Managed Packages.
4. Open the latest version of the vplAds/GetCartProducts integration procedure.
    
    If your latest version of the integration procedure is active, deactivate it first.
5. Open the GetProducts element and add this key/value pair:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d86014e367-option" id="d86014e371">Key</th><td style="vertical-align:top;" headers="d86014e367-desc d86014e371">includeIneligible</td></tr><tr class=""><th style="vertical-align:top;" headers="d86014e367-option" id="d86014e380">Value</th><td style="vertical-align:top;" headers="d86014e367-desc d86014e380">true</td></tr></tbody></table>
6. Add Data Mapper Transform Action element after the GetProducts element and specify these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d86014e395-option" id="d86014e399">Element Name</th><td style="vertical-align:top;" headers="d86014e395-desc d86014e399">GetQualifiedProducts</td></tr><tr class=""><th style="vertical-align:top;" headers="d86014e395-option" id="d86014e408">Data Maper Interface</th><td style="vertical-align:top;" headers="d86014e395-desc d86014e408">FilterQualifiedProducts</td></tr><tr class=""><th style="vertical-align:top;" headers="d86014e395-option" id="d86014e417">Send JSON Path</th><td style="vertical-align:top;" headers="d86014e395-desc d86014e417">%GetProducts%</td></tr><tr class=""><th style="vertical-align:top;" headers="d86014e395-option" id="d86014e426">Send JSON Node</th><td style="vertical-align:top;" headers="d86014e395-desc d86014e426">GetCartProducts</td></tr><tr class=""><th style="vertical-align:top;" headers="d86014e395-option" id="d86014e435">Response JSON Path</th><td style="vertical-align:top;" headers="d86014e395-desc d86014e435">GetCartProductsFiltered</td></tr></tbody></table>
7. Open the SuccessResponse element and make these changes:
    1. Update the value of the GetProducts key to %GetQualifiedProducts%.
    2. Update the value of the Execution Conditional Formula to:
        
        `ISNOTBLANK(%offset%) AND (%GetQualifiedProducts:totalSize% > 0 OR (%GetQualifiedProducts:totalSize% == 0 AND %GetQualifiedProducts:messages|1:code% == '101') OR (%GetQualifiedProducts:totalSize% == 0 AND %GetQualifiedProducts:totalDisqualifiedProducts% > 0`
8. Open the FailureResponse element and make these changes:
    1. Update the value of the Send JSON Path to GetQualifiedProducts.
    2. Update the value of the Execution Conditional Formula to:
        
        `%GetQualifiedProducts:totalSize% == 0`
9. From Setup, open the Media Configuration custom setting and click **Manage**.
    
    1. Click **isProductFetchServerEnabled**.
    2. Click **Edit** and select **Setup Value**.
    3. Save your changes.
    
    If you can't find isProductFetchServerEnabled in the Media Configuration custom setting, then you must create it with the specified values.