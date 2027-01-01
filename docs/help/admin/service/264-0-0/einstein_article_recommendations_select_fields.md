---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35fb6a809f4d4eeff05462d617849e2d303c1810ae09fb42630fe3a60d7f7119
title: Select Languages and Fields for Your Article Recommendation Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/einstein_article_recommendations_select_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.einstein_article_recommendations_select_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92bd16c8a732ccbc2d722816464a5e73752e8db98e7d36a47b5bb9cfada5b02c
description: Select which supported languages to include in your model. Then select fields on cases and knowledge articles that Einstein Article Recommendations can analyze to identify relevant articles.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Select Languages and Fields for Your Article Recommendation Model

Select which supported languages to include in your model. Then select fields on cases and knowledge articles that Einstein Article Recommendations can analyze to identify relevant articles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94165e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94165e58 ">To use Einstein Article Recommendations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94165e58 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Unsure which fields to choose? Learn more in [Understanding Model Quality and Improve Recommendations](https://help.salesforce.com/s/articleView?id=service.einstein_article_recommendations_scorecard.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Einstein Article Recommendations, and select **Einstein Article Recommendations**.
2. To create your model, under Select Fields, click **Next**.
3. Select supported languages that you want to include in your model, and click **Next**.
    
    Verify that these languages are active in your Knowledge settings.
4. Select unencrypted case fields that you want to incorporate into your model, and click **Next**.
    
    ![Field selection screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/article_recommendations/ear_setup_screen_2.png)
5. Select unencrypted fields from Knowledge articles that you want to incorporate into your model, and click **Save**.
    
    ![Knowledge field selection screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/article_recommendations/ear_setup_screen_3.png)

After you select languages and fields, build the model so you can activate it.