---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67d61e710e1a4dd859565b3c70b0185e1bfd8f5047b7470b7243c615894b1313
title: Set Up Calculated Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_unified_health_scoring_cdp_calculated_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_cdp_calculated_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7bbe99e9de1cd587b5970b5388e5af1e593cc469d5b0a57bc1e304d36eb66cc
description: Calculated insights use the data stored in data model objects to run aggregates and derive scores. You can use either SQL queries or the Calculated Insights Builder to configure the score derivation logic.
products:
  - Health
release: "264"
---
# Set Up Calculated Insights

Calculated insights use the data stored in data model objects to run aggregates and derive scores. You can use either SQL queries or the Calculated Insights Builder to configure the score derivation logic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150325e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150325e60 ">To manage Data 360</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150325e60 ">Data Cloud Architect permission set </td>

          </tr>
        </tbody>
      </table>

You must wait approximately 30–60 minutes after setting up a data stream and data model object before you can configure a calculated insight.

1. In the App Launcher, find and select **Calculated Insights**.
2. Click **New**.
3. Choose how you want to create your insights and click **Next**.
    
    To learn how to configure calculated insights, see [Calculated Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights.htm&type=5&language=en_US).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)
    
    Important Ensure that you define a measure and dimension for your calculated insight. The measure is the derived score value and the dimension is a reference to the patient record. When you define these attributes, fields are created in that insight to store their values. If you use the Calculated Insights Builder, you define the measure and dimension attributes on the Aggregate element.

That’s it! You’re done configuring Data 360 for Unified Health Scoring.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)

Tip Make a note of the API names of the different calculated insights you set up and their measure and dimension fields. You need this information at a later stage to map score categories to their calculated insights.

#### See Also

- [_Customer Data Platform_: Calculated Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights.htm&type=5&language=en_US)