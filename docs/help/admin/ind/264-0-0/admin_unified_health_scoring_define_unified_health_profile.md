---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0459da4f1627d2e12c5aa13ccc16108473fd92ecf478243eaa1fef3e55f455cc
title: Define a Unified Health Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_unified_health_scoring_define_unified_health_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_define_unified_health_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c34ac32b3f2fa6af07d02ae26fd6390fea05ca9eb746e49f6109a63db5b51bce
description: To define a unified health profile, create its score category, classify score ranges, and define subcategories. If you use Data 360 to calculate scores, also map its category and subcategories to their calculated insights in Data 360.
products:
  - Health
release: "264"
---
# Define a Unified Health Profile

To define a unified health profile, create its score category, classify score ranges, and define subcategories. If you use Data 360 to calculate scores, also map its category and subcategories to their calculated insights in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important The use of certain sensitive data such as age, gender identity, or race, as well as others in the calculation of a Unified Health Score may introduce bias into your scores and predictions. We suggest you select these attributes thoughtfully, consistent with your organization's best practices for bias mitigation.

1. **[Create a Score Category](https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_unified_health_profile_category.htm&release=264.0.0&type=5)**  
    Create a score category for your unified health profile using the Score Category metadata in Setup.
2. **[Classify Score Ranges](https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_unified_health_profile_classify_ranges.htm&release=264.0.0&type=5)**  
    After you create a score category or subcategory, classify how its score ranges are interpreted. This classification helps your users quickly identify if a score is ‘great’ or ‘concerning’. Consult with your subject matter experts when you decide how to classify different ranges for each type of category.
3. **[Create Subcategories](https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_unified_health_profile_subcategories.htm&release=264.0.0&type=5)**  
    Subcategories add depth to a unified health profile by adding information about a score’s subcomponents. You define subcategories using the same Score Category metadata you use to define a score category for your unified health profile. The only difference is that subcategories have a value in their Parent Category field.
4. **[Map Categories to Calculated Insights](https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_unified_health_profile_map_categories.htm&release=264.0.0&type=5)**  
    To run the Score Synchronization API, you have to map score categories to their corresponding calculated insights in Data 360. This step isn’t required if you don’t use Data 360 or the Score Synchronization API.