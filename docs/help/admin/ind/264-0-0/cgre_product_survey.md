---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d6efbf2d76f24e3885ff1e75287d1375b424cbe0c75d40cb659c789e67f556e
title: Product Survey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_product_survey.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_product_survey.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 685e5fdde262436dac2fe1ec8166ad6457733d1db5b3a9a5f614d575442fa6cb
description: Answer the surveys shown in a visit while executing the visit.
products:
  - Consumer Goods
release: "264"
---
# Product Survey

Answer the surveys shown in a visit while executing the visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d9654e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9654e63 ">To answer surveys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9654e63 ">Visit Execution</td>

          </tr>
        </tbody>
      </table>

You can answer the survey only in the data type that's defined in the assessment task definition. You can add new products to the survey list. Additionally, you can use the filter option to quickly search a product for which you need to record a survey answer.

If you’ve access to visits, you can review answered surveys for a completed visit even if the surveys aren’t valid on the current date. For example, if a survey isn’t currently valid for a visit but was valid when the visit was completed, then the system shows the surveys for the completed answers. Similarly, if a product assortment isn’t currently valid for a visit, but was valid when the visit was completed, then the system shows the surveyed products. But if a product is deleted from the database, the product isn’t shown even if it’s added to the survey.

1. Go to the Product Survey and answer all the required survey questions for a product.
2. To add products that aren't listed in Product Survey, Click Add Product.
3. To filter the list of products, select an option from the Products dropdown menu.
4. Every product belongs to a product category and to filter them by category, select an option from the Product Category dropdown menu.