---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1fd9a1422a8ea86a92f284996f9b060aca3e09502c371e0d2b2137955563551
title: Create Subcategories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_unified_health_scoring_unified_health_profile_subcategories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_unified_health_profile_subcategories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c60ddc7b3a00d27b10dcfb540af69dbe01c2af48eddbc4531d3fa576290e2eb8
description: Subcategories add depth to a unified health profile by adding information about a score’s subcomponents. You define subcategories using the same Score Category metadata you use to define a score category for your unified health profile. The only difference is that subcategories have a value in their Parent Category field.
products:
  - Health
release: "264"
---
# Create Subcategories

Subcategories add depth to a unified health profile by adding information about a score’s subcomponents. You define subcategories using the same Score Category metadata you use to define a score category for your unified health profile. The only difference is that subcategories have a value in their Parent Category field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d204197e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204197e60 ">To define a unified health profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204197e60 ">Health Cloud Admin Permission Set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Unified Health Scoring Settings in the Quick Find box, and then select **Unified Health Scoring Settings**.
2. Select the score category to define subcategories for.
    
    You can only see top-level score categories on this screen. If you’re trying to create a subcategory for a subcategory, open its parent category and navigate to the subcategory.
3. Click **Add Subcategory**.
4. Enter a name, description, and icon URL.
5. Click **Done**.
6. Classify score ranges and create subcategories for your subcategory the same way you did for its parent category.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note You can create up to two levels of subcategories for the top-level score category. This means that your top-level category can have a subcategory, and that subcategory can have a subcategory too.
7. Repeat these steps until you’ve created two more subcategories.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note The Score Details for Unified Health Scoring Lightning component only displays three subcategories for a category. You can create additional subcategories, but your users won’t see them.

Now that you’re done defining your unified health profile, the next step is to map it to a calculated insight in Data 360. This step is required only if you use Data 360 as your score derivation solution.