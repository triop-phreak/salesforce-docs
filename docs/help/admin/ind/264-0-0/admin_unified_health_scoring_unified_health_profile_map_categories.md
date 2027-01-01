---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9cdcd09bbe1e43f4e738ecd5a26e0feb4e4279ffd2422cc607e27025414175c
title: Map Categories to Calculated Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_unified_health_scoring_unified_health_profile_map_categories.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_unified_health_profile_map_categories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 032b88ae0869811bf911d729d268a829bdbc90bda39ace4cfbbb18fb705fdba9
description: To run the Score Synchronization API, you have to map score categories to their corresponding calculated insights in Data 360. This step isn’t required if you don’t use Data 360 or the Score Synchronization API.
products:
  - Health
release: "264"
---
# Map Categories to Calculated Insights

To run the Score Synchronization API, you have to map score categories to their corresponding calculated insights in Data 360. This step isn’t required if you don’t use Data 360 or the Score Synchronization API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177784e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177784e60 ">To define a unified health profile</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177784e60 ">Health Cloud Admin Permission Set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Unified Health Scoring Settings in the Quick Find box, and then select **Unified Health Scoring Settings**.
2. Select the score category you have to map a calculated insight for.
    
    You can only see top-level score categories on this screen. To map a subcategory, open its parent category and navigate to the subcategory.
3. Click **Map Calculated Insights**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip Now’s a good time to pull up the API names you noted down as part of the [Set Up Calculated Insights](https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_cdp_calculated_insights.htm&release=264.0.0&type=5 "Calculated insights use the data stored in data model objects to run aggregates and derive scores. You can use either SQL queries or the Calculated Insights Builder to configure the score derivation logic.") instructions.
4. In the **Insight Name** field, enter the API name of the corresponding calculated insight.
5. In the **Insight Score Field Name** field, enter the API name of the score field you created as the measure of the calculated insight.
6. In the **Insight Subject Field Name** field, enter the API name of the patient lookup you created as the dimension of the calculated insight.
7. If you created a field in your calculated insight to capture score dates, enter that field’s API name in the **Insight Date Field Name** field.
8. Click **Done**.
9. Repeat these steps for each score category you’ve defined.

And that’s it! Your score categories are now compatible with Data 360 and the Score Synchronization API.