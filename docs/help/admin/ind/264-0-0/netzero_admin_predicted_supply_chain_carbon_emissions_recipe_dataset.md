---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5b6f0da84168d86a05237772076f5a294a4559b3d3acb85c6f9ff6b0e9cad94
title: Generated Recipe and Dataset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_predicted_supply_chain_carbon_emissions_recipe_dataset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_predicted_supply_chain_carbon_emissions_recipe_dataset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a47b8037d7059c0edc484c28fce93df5eba85e17b1fcc3cac9c6f4b5cf4b01a
description: The app created by using the Prediction of Supply Chain Emissions template creates the Predicted Supply Chain Emissions Dataset recipe.
products:
  - Net Zero
release: "264"
---
# Generated Recipe and Dataset

The app created by using the Prediction of Supply Chain Emissions template creates the Predicted Supply Chain Emissions Dataset recipe.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the CRM Analytics for Net Zero add-on license</td></tr></tbody></table>

The Predicted Supply Chain Emissions Dataset recipe aggregates scope 3 emissions based on the scope 3 procurement items and procurement emissions factor set items. The recipe then segregates the emissions by USEEIO category and the corresponding company growth factor, and calculates the company’s growth ratio based on the company growth factors. The total scope 3 emissions are then multiplied with the growth ratio to get carbon emission predictions. The emission predictions are then stored in the Predicted Supply Chain Emissions dataset.

You can modify the recipe in these scenarios.

- Your schema has deviated from the Net Zero schema.
- A custom field of an existing entity has changed.
- The usage of feature data has changed from an existing entity to a custom entity.
- The data hasn’t loaded properly.
- The app has stopped working because of incorrect data values.

#### See Also

- [Manage Recipes](https://help.salesforce.com/articleView?id=analytics.bi_integrate_data_prep_recipe_manage_monitor.htm&type=5&language=en_US)
- [Run Data Sync and Recipes to Create and Refresh Datasets](https://help.salesforce.com/articleView?id=analytics.bi_integrate_run_schedule_jobs.htm&type=5&language=en_US)
- [Einstein Discovery Capacities and Requirements](https://help.salesforce.com/articleView?id=analytics.bi_edd_limits.htm&type=5&language=en_US)