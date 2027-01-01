---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3902141c52ec1961af6a9c28d96e03e7bc38cbca129ab6dd39917e53ab268482
title: Restore a Previous Version of a Recipe
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_recipe_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_recipe_versions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db20042058e0c0f572b3f1ecb0921084322f8dd861a5aa05b4cab85db3a4fc65
description: Test new ideas on recipes in Salesforce Data Pipelines. If you break a recipe, you can revert to a previous version. For recipes with multiple collaborators, each version displays the name of the contributor who made an update.
products:
  - Cross Cloud
release: "264"
---
# Restore a Previous Version of a Recipe

Test new ideas on recipes in Salesforce Data Pipelines. If you break a recipe, you can revert to a previous version. For recipes with multiple collaborators, each version displays the name of the contributor who made an update.

1. To view a recipe’s version history, click the Version History button (![Version History button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_versionHistory_recipe.png)).
    
    ![The Version History panel shows the date and user who saved each version of the recipe.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_versions.png)
2. To view a previous version, click the date of the version.
3. To make sure you don’t lose changes to a version, save the changes before switching to another version. Saving changes to an old version makes it the current version.
4. To add a description to a version, click the down arrow (![Down Arrow button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_button_add_version_desc.png)) next to the version date and click **Add Description**.
    
    ![The Add Description open appears after you select the down arrow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_recipe_versions_add_desc.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_example.png)

Example

Data Prep can store up to 20 versions for each recipe—10 with descriptions and 10 without. The latest versions are always kept. For example, if there are 10 versions with descriptions and another version with a description is added, the oldest one with a description is deleted.