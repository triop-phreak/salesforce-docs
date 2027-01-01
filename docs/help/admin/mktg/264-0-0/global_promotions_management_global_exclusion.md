---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09f457cdbf8e97d3c3e58523f20c0cda548f281ea73174ca2bf0efafc1d5e778
title: Exclude Products and Categories from All Promotions in a Rule Library
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_global_exclusion.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_global_exclusion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 292bd82e2a9424a82193e5364c91f6d00bee2436a33dd5c27ee9f8d54fc4804b
description: Save setup time by excluding products and categories from the eligibility criteria and discounts of all promotions in a rule library. Create categories named after your rule library, and then add the products and categories to exclude.
products:
  - Marketing
release: "264"
---
# Exclude Products and Categories from All Promotions in a Rule Library

Save setup time by excluding products and categories from the eligibility criteria and discounts of all promotions in a rule library. Create categories named after your rule library, and then add the products and categories to exclude.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12294e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12294e67 ">To view categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12294e67 ">Promotion Viewer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12294e67 ">To manage categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12294e67 ">Promotion Designer</td>

          </tr>
        </tbody>
      </table>

During cart evaluation, the pricing engine temporarily removes excluded products so that they don’t qualify for promotions or contribute to spend-based thresholds. After evaluation, the items are returned to the cart. Specifically, excluded items do not count toward:

- Promotion qualification: The price or quantity of an excluded item doesn't count toward eligibility thresholds, such as a minimum spend amount or a required item count.
- Promotion discounts: An excluded item can’t receive a line-level discount, and its price is subtracted from the transaction amount proportionately before a cart-level discount is applied and distributed proportionally.

1. From the App Launcher, find and select **Categories**.
2. Click **New**.
3. For the category name, enter the rule library’s API name, two underscores, and then the rest of the name. For example, enter MyRuleLibrary\_\_Clearance.
4. Save your changes.
5. Add the products and child categories that must never qualify to this category. See [Assign Products to Catalog Categories in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_assign_products_to_catalog_cat_and_subcategories.htm&type=5&language=en_US).