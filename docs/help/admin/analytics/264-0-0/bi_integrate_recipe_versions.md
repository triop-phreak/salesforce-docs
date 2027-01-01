---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c6e5841cd1f0f5b4b45645cb0a98739b3a4b288b5ff74f269b114343f13dde7
title: Restore a Previous Version of a Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_recipe_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_recipe_versions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c21df1c1709886c3b9f40ca95754e2169c8807f381aa7b1a5397d95d0c097282
description: Test new ideas on recipes in CRM Analytics. If you break a recipe, you can revert to a previous version. For recipes with multiple collaborators, each version displays the name of the contributor who made an update.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Restore a Previous Version of a Recipe

Test new ideas on recipes in CRM Analytics. If you break a recipe, you can revert to a previous version. For recipes with multiple collaborators, each version displays the name of the contributor who made an update.

1. To view a recipe’s version history, click the Version History button (![Version History button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_button_versionHistory_recipe.png)).
    
    ![The Version History panel shows the date and user who saved each version of the recipe.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_recipe_versions.png)
2. To view a previous version, click the date of the version.
3. To make sure you don’t lose changes to a version, save the changes before switching to another version. Saving changes to an old version makes it the current version.
4. To add a description to a version, click the down arrow (![Down Arrow button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_button_add_version_desc.png)) next to the version date and click **Add Description**.
    
    ![The Add Description open appears after you select the down arrow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/analytics/images/bi_integrate_recipe_versions_add_desc.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example

Data Prep can store up to 20 versions for each recipe—10 with descriptions and 10 without. The latest versions are always kept. For example, if there are 10 versions with descriptions and another version with a description is added, the oldest one with a description is deleted.