---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5a579e1ff66a4592df1df7b674307bd710d5164d9e844b26bf7366c40bfcf7b
title: Build Your Recommendation Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/reply_rec_build.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.reply_rec_build.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2244c0a6dc229cd00115bb0d4041a43543416347062f7775e5a9a84ee63a9fe
description: After you enable Einstein Reply Recommendations, you can build your model if you have enough closed chats.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Build Your Recommendation Model

After you enable Einstein Reply Recommendations, you can build your model if you have enough closed chats.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98350e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98350e58 ">To build the Einstein Reply Recommendations model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98350e58 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Einstein Reply Recommendations, and then select **Einstein Reply Recommendations**.
2. On the Einstein Reply Recommendations Setup page, click **Let’s Go**. If you don’t have [enough closed chats](https://help.salesforce.com/s/articleView?id=service.reply_rec_prepare.htm&release=264.0.0&type=5 "Before you set up Einstein Reply Recommendations, review the data requirements and testing tips. Reply recommendations are included in the Service Cloud Einstein add-on license.") to build a model, you get a message here.
3. To let Einstein analyze your chat data and generate a list of replies, click **Build Model**.
    
    ![Build your reply recommendations model.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/err_build.png)

Einstein creates two models from this initial build. One identifies potential reply templates from past chats and service rep utterances. A second model identifies data patterns in live chats and then recommends that reply to service reps in real time.

After the initial build, each month Einstein retrains the model that recommends replies to your service reps in real time. To see your last build date, in the Einstein Reply Recommendations page in Setup, select **Model Setup**.

![Check for the last build date highlighted under the Model Setup tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/reply_recommendations_last_build.png)