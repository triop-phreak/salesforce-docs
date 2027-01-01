---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6664d85a6b8a86718faf5830b1d82720b4891e6c91c255f327838b836bd5a940
title: Get Predictions in CRM Analytics Recipes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_prediction_recipe.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_prediction_recipe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a191b3024e1f605f3c8300661c636ca0173c802f62b8dc6fc2c51ee6459065e
description: Use the Discovery Predict transformation in Data Prep recipes to populate CRM Analytics datasets with predictions, top predictors, and improvements.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Get Predictions in CRM Analytics Recipes

Use the Discovery Predict transformation in Data Prep recipes to populate CRM Analytics datasets with predictions, top predictors, and improvements.

When you run a Data Prep recipe with a Discovery Predict node, Einstein calculates and saves predicted outcomes on a row-by-row basis. You can optionally store descriptions of top predictors and improvements. The Discovery Predict transformation requires a deployed model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note To view predictions, improvements, and related details, users must have the View Einstein Discovery Recommendations permission assigned to their Salesforce account. To learn more, see [Assign Einstein Discovery Permission Sets to Users](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_setup_assign_permsets.htm&release=264.0.0&type=5 "After you have defined permission sets for Einstein Discovery users, you can assign the appropriate permission sets to individual users or groups of users. You can assign multiple permission sets to an individual user account.").

To configure predictions and improvements in Data Prep recipes, see [Discovery Predict Transformation: Get Einstein Discovery Predictions](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_transformation_einsteinpredict.htm&release=264.0.0&type=5 "In CRM Analytics, use the Discovery Predict transformation to populate your datasets with predictive and prescriptive intelligence. When you run a Data Prep recipe with a Discovery Predict node, Einstein calculates and saves predicted outcomes on a row-by-row basis. You can optionally store descriptions of top predictors and improvements. With the Discovery Predict node, you can quickly evaluate predictions across a large set of data, assess multiple models before deploying them into production, and aggregate this information in a dashboard.").