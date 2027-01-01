---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c1ad13a39413a5ef61d30985162c7ce7158cd7edf4eebaf8280b9cb50313e01
title: Classify Score Ranges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_unified_health_scoring_unified_health_profile_classify_ranges.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_unified_health_profile_classify_ranges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34c818e36376b327ae5ca4037846286f948d9a43a2eac4189c8526022b021242
description: After you create a score category or subcategory, classify how its score ranges are interpreted. This classification helps your users quickly identify if a score is ‘great’ or ‘concerning’. Consult with your subject matter experts when you decide how to classify different ranges for each type of category.
products:
  - Health
release: "264"
---
# Classify Score Ranges

After you create a score category or subcategory, classify how its score ranges are interpreted. This classification helps your users quickly identify if a score is ‘great’ or ‘concerning’. Consult with your subject matter experts when you decide how to classify different ranges for each type of category.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d162666e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162666e60 ">To define a unified health profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162666e60 ">Health Cloud Admin Permission Set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Unified Health Scoring Settings in the Quick Find box, and then select **Unified Health Scoring Settings**.
2. Select the score category to classify score ranges for.
    
    You can only see top-level score categories on this screen. If you’re trying to classify score ranges for a subcategory, open its parent category and then navigate to the subcategory from there.
3. Click **Add Classification**.
4. Enter a classification name.
    
    This name helps users interpret scores.
5. Select a color code for your range.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip Be mindful of cultural differences when you choose a color code. Different colors mean different things in different cultures.
6. Enter a start and end value for your range and click **Done**.
    
    Ensure that the ranges you define don’t overlap with each other or leave any gaps.
7. Repeat these steps until you’ve classified the full range of a category. Make sure that ranges don’t overlap and that you don’t have any gaps.

Your unified health profile is technically complete at this point. However, we strongly recommend defining a few subcategories to give it more depth.