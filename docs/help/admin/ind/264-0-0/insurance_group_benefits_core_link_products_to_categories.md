---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc46786c803a54410235b22cd246968f664cffd1532548811b53d485498c1a12
title: Link Products to Categories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_link_products_to_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_link_products_to_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab083f8306623976a98e162dc4255006881c54e4a56fa3075c5fefe2615c973b
description: Assign products to categories so they appear in the right place in the catalog. The category defines group class contribution and organizes plan selection for members. Each product in group insurance must belong to exactly one category, while a category can hold multiple products. For example, the Medical category includes Medical Platinum, Medical Gold and other medical plans.
products:
  - Insurance
release: "264"
---
# Link Products to Categories

Assign products to categories so they appear in the right place in the catalog. The category defines group class contribution and organizes plan selection for members. Each product in group insurance must belong to exactly one category, while a category can hold multiple products. For example, the Medical category includes Medical Platinum, Medical Gold and other medical plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d411189e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d411189e70 ">To create group benefits product model </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d411189e70 ">Product catalog management administrator</td>

          </tr>
        </tbody>
      </table>

1. Open the category you created. For example, Medical.
2. Click **Related**.
3. In the Products section, click **Assign Products**.
4. Select the products you want to include, for example, Medical Platinum, Medical Gold, and Medical Silver.
5. Click **Next**.
6. Save your changes.

Product categories also determine how plans are assigned to members. When a contract uses automated plan assignment, the system resolves one eligible plan for each member in each product category. See [How Automated Plan Assignment Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_how_it_works.htm&release=264.0.0&type=5 "Automated plan assignment reads contract group plans, applies group class eligibility, and creates Group Census Member plans without requiring plan data in the census upload.").