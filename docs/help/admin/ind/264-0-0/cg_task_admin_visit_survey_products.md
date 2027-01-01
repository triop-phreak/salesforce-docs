---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d20cb8c0dd6b24330efc1cacb02a003b8964bd0014df6918aab73b1291c9458
title: Manually Add Products to a Survey
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_visit_survey_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_visit_survey_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 397372bedb4761bee01d176df2a7e9c12f6aa9425f4c0fb1ee67e0f12aee6d0f
description: You can manually add products for which surveys are to be conducted during a visit.
products:
  - Consumer Goods
release: "264"
---
# Manually Add Products to a Survey

You can manually add products for which surveys are to be conducted during a visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34843e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34843e63 ">To manually add products to a survey:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34843e63 ">
              <p>CGCloud Supervisor</p>
              <p>OR </p>
              <p>CGCloud Retail Supervisor User AND CGCloud Retail User
              </p>
              <p>OR</p>
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail
                User</p>
            </td>

          </tr>
        </tbody>
      </table>

Here are the conditions for manually adding products to surveys:

- The Add Job Policy option is selected in the associated visit template.
- The status of the visit is either Planned or Unscheduled.
- One product is added only one time.
- The sales org of the product and the customer is the same.

You can add products that aren’t included in the product assortments assigned to the customer. If the added product is already included in the visit survey, then:

- The product is highlighted.
- The existing activities related to the product are retained.
- The activities that aren’t part of the product initially are added.

When a visit is reopened, the manually added product is shown in the product list only if at least one survey is answered before the visit is saved.

1. From the App Launcher, find and select **Visits**, and then select a visit.
2. Click **View Surveys**.
3. Select a product, and then click **Add Surveys**.
    
    The product is added. All surveys related to the visit through the relevant activity are available for the new product.