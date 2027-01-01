---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bc1a137998c57c297b4bd4691329d3fce86ea33e88c6739e0cede62d06f9110
title: Unified Health Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_unified_health_scoring_unified_health_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_unified_health_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38137849c2a6eba17b4566ecacd0c99c0cecf9b004f9c8da45ff3c0236102ebd
description: A unified health profile is the holistic view of a patient that covers the different aspects of their health and healthcare. This multidimensional view is achieved by defining a parent category for your profile and then defining all the subcategories that contribute to its performance.
products:
  - Health
release: "264"
---
# Unified Health Profile

A unified health profile is the holistic view of a patient that covers the different aspects of their health and healthcare. This multidimensional view is achieved by defining a parent category for your profile and then defining all the subcategories that contribute to its performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

A unified health profile comprises the following:

- Score Category: The primary theme of a unified health profile. A score category is at the top level of a unified health profile.
- Score Range Classification: The interpretations of different ranges of a category’s or subcategory’s scores. You can classify multiple score ranges for a category.
- Subcategory: The components that together form the parent category or theme of a unified health profile. These subcategories are structurally the same as a score category because they’re defined using the same metadata type. But subcategories have parent categories, and score categories don’t. A unified health profile’s score category can have up to two levels of subcategories, and each category or subcategory can have up to three subcategories under it.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note The scores of subcategories don’t roll up to the score of a parent category. Scores for categories at all levels are derived by the associated calculated insights in Data 360. If you need scores for subcategories to roll up to higher levels, you have to explicitly configure your score calculation logic to function that way.

If you use Data 360 as your score calculation system, you also have mappings that connect categories and subcategories to their associated calculated insights.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important The use of certain sensitive data such as age, gender identity, or race, as well as others in the calculation of a Unified Health Score may introduce bias into your scores and predictions. We suggest you select these attributes thoughtfully, consistent with your organization's best practices for bias mitigation.