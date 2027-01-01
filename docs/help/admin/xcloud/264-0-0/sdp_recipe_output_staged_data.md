---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57ffbdda5d05c13c0ca0996ae53d74fd5957eab0f353df8291c2bf1be6427bd5
title: Run Sequential Recipes with Staged Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_recipe_output_staged_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_output_staged_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c277761ada69292bb4ca28e3f34524f0fbc4887ba2f4bf60069e075016f1469
description: When your data strategy involves multiple recipes, you can reduce processing time by using staged data instead of datasets. Place the steps you would otherwise repeat into one recipe that outputs results as staged data. Subsequent recipes can then use the staged data as input nodes to do other work. For example, rather than merge account and opportunity data in several region-specific forecasting recipe, merge in an initial recipe that outputs the results as staged data, and use this data in the other recipes
products:
  - Cross Cloud
release: "264"
---
# Run Sequential Recipes with Staged Data

When your data strategy involves multiple recipes, you can reduce processing time by using staged data instead of datasets. Place the steps you would otherwise repeat into one recipe that outputs results as staged data. Subsequent recipes can then use the staged data as input nodes to do other work. For example, rather than merge account and opportunity data in several region-specific forecasting recipe, merge in an initial recipe that outputs the results as staged data, and use this data in the other recipes

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note

Staged data can’t be used in dataflows, dashboards, or lenses.

Staged data acts as “cache”, and isn’t suited to cases where the original records can’t be retrieved from the source system, whether that be Salesforce or outside. For example, don’t use staged data as a snapshot dataset where you read and write to the same staged data in a recipe. Also, don’t use a staged dataset as a “system of record”.

After performing a site switch or instance refresh, recreate the staged data from its original source using the appropriate recipes.

Build your recipe with Data Prep and add an output node. Write the output node to Staged Data.

![Choose Staged Data when configuring an output node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_staged_data_1.png)

After you save the output, you can’t change the type. To change from staged data to a dataset or a dataset to staged data, create another output node.

Build your second recipe. When you add the input data, select the staged data from your first recipe.

![To use staged data, select the staged data output from the first recipe.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_staged_data_2.png)

Continue to build and save your recipe. When the recipe sequence runs, the staged data is used as an input source.

Staged data is retained for 7 days and its rows are counted in the row limits for recipes.