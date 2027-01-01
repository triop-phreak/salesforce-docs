---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad2ef333f8a3126b570dadd444c9085b49f38cd7595fd3bf4df3f28c761629e5
title: Impute Missing Text Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_story_impute_text.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_impute_text.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 782cf6986eaefac3c42ee7be7c805ae2746c853b1c4fdc74201ec2a31ffe8c45
description: Einstein Discovery allows you to impute missing text values in your dataset. Enable imputation on a text variable, and Einstein Discovery automatically replaces missing values with data derived from another subset of your data.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Impute Missing Text Values

Einstein Discovery allows you to impute missing text values in your dataset. Enable imputation on a text variable, and Einstein Discovery automatically replaces missing values with data derived from another subset of your data.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122770e52">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122770e52 ">To configure number fields in a model:</td>
              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122770e52 ">Create and Update Einstein Discovery Models</td>
            </tr>
          </tbody>
        </table>

1. In Model Setup, select a variable that contains **Replace Missing Values** alert to open its Settings in the right panel.
2. Click the **Transform** dropdown menu and select **Replace Missing Values**.
    
    ![Impute missing values for a variable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_story_impute_text.png)
3. Click **Update Model**. Return to Model Setup after the update is complete to review the predicted values in the table and chart.
    
    ![Impute missing values for a variable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_story_impute_text_2.png)