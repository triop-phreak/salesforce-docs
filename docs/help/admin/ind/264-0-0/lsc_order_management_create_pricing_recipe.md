---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5322fac4bdead184b636e3abe72352d7c43bab533f817caef1332c8eff3e3ffe
title: Create a Pricing Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_create_pricing_recipe.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_create_pricing_recipe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2131cc443dd617d96d7f3f12238177356f749ff48caecf4c56c612131c26f7a7
description: A pricing recipe helps you create and manage detailed pricing strategies.
products:
  - Life Sciences
release: "264"
---
# Create a Pricing Recipe

A pricing recipe helps you create and manage detailed pricing strategies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89892e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89892e66 ">To create a pricing recipe:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89892e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

These recipes associate data from selected objects with decision tables to develop comprehensive pricing procedures. See [Pricing Recipes Setup](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_recipes.htm&type=5&language=en_US).

A default pricing recipe is an org-level pointer. Set the default pricing recipe one time, after you activate your recipe, and update it whenever you switch to a different version. When you change the default recipe, the new recipe applies to new quoted orders from that point forward and doesn't reprice existing quotes.

1. Create decision tables. See [Configure Decision Tables](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_decision_tables.htm&type=5&language=en_US).
    
    If you select **Use null as a lookup value**, when using the mobile app, field reps must enter a value for fields that you mark as required. To allow a null value for a field, configure the field as optional.
    
    When using the web app, if you select **Use null as a lookup value**, Salesforce handles the null value as an optional condition even when you cofigure a field as required. So, field reps can ignore entering a value for a field that you've marked as required.
2. Create a pricing recipe with the usage subtype set to Life Sciences Commercial. See [Pricing Recipes](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_recipes.htm&type=5&language=en_US).
3. From the Price Adjustment Matrix tab, map a decision table to each pricing element.
    
    For example, select the List Price element for the Price Book Entries V2 decision table. When you configure the List Price element in a pricing procedure, the Price Book Entries V2 decision table determines the product prices.
4. Activate the pricing recipe.
5. Set one pricing recipe as default.
    
    You can select only one pricing recipe as the default per usage subtype.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important If you edit a decision table used by your pricing recipe, regenerate the metadata cache. Until you do, a field rep's iPad can show different prices or discounts than the web for the same product.