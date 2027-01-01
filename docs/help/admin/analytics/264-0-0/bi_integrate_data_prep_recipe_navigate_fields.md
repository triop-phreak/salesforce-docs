---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f31a2cfedcf60aa2af099428f680f2e53ec99206b6b88c26cbc2abfc536d1f3c
title: Navigate Columns in a Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_data_prep_recipe_navigate_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_data_prep_recipe_navigate_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c55de9f5451850249b3f259c8865f1589e76432d021b59f19479573c8a99c752
description: As you add data and transform fields, the number of columns in your recipe preview increases, which makes it harder to find the columns that you want to work with. Use the column view to quickly find the columns that you need, and hide the ones you don't.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Navigate Columns in a Recipe

As you add data and transform fields, the number of columns in your recipe preview increases, which makes it harder to find the columns that you want to work with. Use the column view to quickly find the columns that you need, and hide the ones you don't.

To open the column view, click the **Columns** tab at the top of the recipe editor.

![Columns tab in recipe editor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_data_prep_recipe_navigate_fields.png)

Columns are color-coded to distinguish columns from different sources. To quickly find a column, start typing its name in the Search columns box (1) to narrow down the list of columns. When you see the column that you want, click it to see its column profile on the right. To view or edit the column’s metadata, click **Attributes** (2) in the profile pane. Here you can edit the API names and labels of new columns that you create in a recipe, and the labels of existing columns. If you decide that you don’t need the column in the recipe, select **Hide Column** (3) from the column menu. Columns that you hide appear in a separate list (4). To add a hidden column to the recipe, select **Add to Recipe** from its menu.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note If you hide a column in the navigator, by default it is not included when the recipe runs. However, you can choose to include the column when you run the recipe.