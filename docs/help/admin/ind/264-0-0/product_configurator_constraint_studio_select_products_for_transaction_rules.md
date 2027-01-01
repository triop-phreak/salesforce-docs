---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4594212494bbb7e804f18627e6b688d6925c8c2f9d330ada882b30c2f76c8455
title: Select Products or Product Classes for Transaction-Scope or Group-Scope Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_constraint_studio_select_products_for_transaction_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_select_products_for_transaction_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b99b12af227ef293d94b953597b32a17d245b5f1299976a0f08e0e5dfc7646e8
description: Select the products and product classes that you want to apply rules to.
products:
  - Revenue Cloud
release: "264"
---
# Select Products or Product Classes for Transaction-Scope or Group-Scope Rules

Select the products and product classes that you want to apply rules to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d121764e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121764e81 ">To set up transaction and group-scope rules in Constraint Studio:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121764e81 ">Product Configuration Constraints Designer permission set</td>

          </tr>
        </tbody>
      </table>

1. On the Product Catalog Management (PCM) Home page, under Rules, click the **Transaction Scope Rules** tile.
2. On the Transaction Scope Rules page, in the left column, click the Products icon (![Products icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_constraint_studio_products_icon.png)).
3. Add product classes or products you want to define rules for, or select from items in the list.
4. In the right pane, select an option for Instance Splitting.
    - Allow: the engine splits instances when the constraint requires it
    - Disallow: the engine never splits instances
    - Always: the engine always splits instances