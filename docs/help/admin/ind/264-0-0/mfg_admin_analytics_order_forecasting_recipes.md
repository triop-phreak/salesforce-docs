---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19a3b94303753627d5ccea581acc3d02fb6d1b0f3e67069a7c5b384eb3c7de08
title: Out-of-the-Box Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_admin_analytics_order_forecasting_recipes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_admin_analytics_order_forecasting_recipes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1df4a1ef8324159ed5812209f63ae93faeab923e10ebef3e29a7dbc7112808b9
description: Salesforce provides a customizable, out-of-the-box Order Forecasting for Manufacturing recipe that generates statistical order forecasts for advanced account forecast sets. The forecasting is based on accounts, orders, products, product categories, periods, and advanced account forecast set partners.
products:
  - Manufacturing
release: "264"
---
# Out-of-the-Box Recipe

Salesforce provides a customizable, out-of-the-box Order Forecasting for Manufacturing recipe that generates statistical order forecasts for advanced account forecast sets. The forecasting is based on accounts, orders, products, product categories, periods, and advanced account forecast set partners.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80147e67">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80147e67 ">To edit a recipe:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80147e67 ">Edit CRM Analytics Dataflows OR Edit Dataset Recipes</td>

        </tr>
      </tbody>
    </table>

You can modify the default recipe in these scenarios:

- Your schema deviates from the Manufacturing schema.
- There’s a change in a custom field of an existing entity.
- There’s a change of use from an existing entity to a custom entity.
- The data doesn’t load properly.
- An app stopped working because of incorrect data values.

#### See Also

- [Manage Recipes](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_manage_monitor.htm&type=5&language=en_US)
- [Run Data Sync and Recipes to Create and Refresh Datasets](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_run_schedule_jobs.htm&type=5&language=en_US)