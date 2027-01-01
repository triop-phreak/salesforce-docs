---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3855a7f07c3a3f6c7561a5c2a50c68e56b1c31f290b144a5cd99d097cb26babb
title: Create a Pricing Matrix Omnistudio Data Mapper Extract (JSON)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_pricing_matrix_dataraptor_extract__json_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_pricing_matrix_dataraptor_extract__json_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c42180b152705a6fe8d7e884c347013a61a6c3b9964bcda75a517473eaa19d1
description: To create a pricing matrix, first create a Data Mapper of type Extract (JSON).
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Pricing Matrix Omnistudio Data Mapper Extract (JSON)

To create a pricing matrix, first create a Data Mapper of type Extract (JSON).

1. From the Vlocity Data Mapper tab, click **New**.
2. In the **Interface Name** box, enter a name for the Data Mapper such as ExtractFromOrderItemAttribute.
3. In the **Extract Object Order** section, click **Add**.
    
    ![Extract Object order](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_dataraptor_extractpricingmatrix.jpg)
4. Select one of the following items:
    
    - **OrderItem**
    - **OpportunityLineItem**
    - **QuoteLineItem**
5. In the **Extract JSON Output Path** box, enter OrderItem.
6. From the **Filter** picklist, select **Id**.
7. Click **Transform**.
    
    ![Extract from order item attribute](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_dataraptor_extract_pricingmatrix_mappings.jpg)
8. Click **New Mapping**.
9. From the **Extract JSON Path** picklist, select **OrderItem:Id**.
10. In the **JSON Output Path** box, enter ID.
11. Select **Active**.
12. Repeat steps 8 through 11 for the following:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137098e214">
                  <p style="margin-bottom:0;">Extract JSON Field Path</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d137098e220">
                  <p style="margin-bottom:0;">Transform JSON Output Path</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Extract JSON Field Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d137098e214 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">OrderItem:ListPrice</strong>
                  </p>
                </td>

                <td data-label="Transform JSON Output Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d137098e220 ">
                  <p style="margin-bottom:0;">
                    <kbd>Detail:OriginalPrice</kbd>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Extract JSON Field Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d137098e214 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">OrderItem:Quantity</strong>
                  </p>
                </td>

                <td data-label="Transform JSON Output Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d137098e220 ">
                  <p style="margin-bottom:0;">
                    <kbd>Detail:Quantity</kbd>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Extract JSON Field Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d137098e214 ">
                  <p style="margin-bottom:0;">
                    <strong class="uicontrol">OrderItem:vlocity_cmt__JSONAttribute__c</strong>
                  </p>
                </td>

                <td data-label="Transform JSON Output Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d137098e220 ">
                  <p style="margin-bottom:0;">
                    <kbd>Detail:Item
                      Attr</kbd>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>

When you have finished creating this Data Mapper, create a Data Mapper of type Load(JSON). For more information, see [Create a Pricing Matrix Omnistudio Data Mapper of Type Load (JSON)](https://help.salesforce.com/s/articleView?id=ind.comms_create_a_pricing_matrix_dataraptor_of_type_load_json_.htm&release=264.0.0&type=5 "The second step in creating a pricing matrix is creating a Data Mapper of type Load(JSON). The Data Mapper uses generated values from the calculation procedure and puts it into the order item or other object. The example in this topic uses the OneTimeTotal field with the nonrecurring charge value on the line item object.").

![Extract from order item Attribute](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_dataraptor_extract_allmappings.jpg)