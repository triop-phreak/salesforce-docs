---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbd9befcfd677b6e4220ea70fade819b04f2dad2e7f9f88ffc5f481d2ad3d548
title: Detect Sentiment in Unstructured Text
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_story_sentiment.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_story_sentiment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3587281c9e2cd059c5cdaa753474cc543c0fc36aac7518b23184a2b45578220
description: Process unstructured data during model creation and categorize sentiment as positive, negative, or neutral.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Detect Sentiment in Unstructured Text

Process unstructured data during model creation and categorize sentiment as positive, negative, or neutral.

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
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117166e52">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117166e52 ">To configure text fields in a model:</td>
              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117166e52 ">Create and Update Einstein Discovery Models</td>
            </tr>
          </tbody>
        </table>

1. In Model Setup, select a variable that contains unstructured data, such as comments, and click **Sentiment Analysis** from the **Transform** dropdown menu.
    
    ![Model sentiment.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_story_sentiment.png)
2. Click **Update Model**. Return to Model Setup after the update is complete.
    
    ![Sentiment analysis results.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_story_sentiment_3.png)
3. You can adjust bucket names by clicking **Edit Buckets** then the pencil to update the name.
    
    ![Editing bucket names.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_story_sentiment_2.png)
4. Uncheck bucketed sentiments and use the dropdown menu to exclude sentiments from the model or store them into an “Other” category.