---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3eb733cfa1da9969856217b065367f09850395bacc3ce7ee0d55f4da308d296f
title: Configure Profile Data Graph for the Maximize Email Clicks Recommender
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_profile_dg_for_max_email_clicks.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_profile_dg_for_max_email_clicks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f52eb0f7b0c6fd7381a996e1ef92aa6cb5b6f94652187e9555b516e32dc65188
description: To use the Maximize Email Clicks recommender, add email engagement and personalization data to a standard or real-time profile data graph with Unified Individual as the primary data model object.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure Profile Data Graph for the Maximize Email Clicks Recommender

To use the Maximize Email Clicks recommender, add email engagement and personalization data to a standard or real-time profile data graph with Unified Individual as the primary data model object.

Use the instructions in [Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&language=en_US), but select the objects and fields listed here.

1. Select **Unified Link Individual**, and click + to add it.
2. Select **Individual**, and click +.
3. Next to Individual, click + and select **Personalization Log**.
4. Next to Personalization Log, click + and select **Email Engagement**.
5. Select these related objects, and add the required fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note Some fields are preselected for some objects. Leave those fields selected.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:27.027027027027025%">
              <col style="width:27.027027027027025%">
              <col style="width:45.945945945945944%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7007e96">Related Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7007e99">Field Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7007e102">Field API Name</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e96 ">Personalization Log</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e99 ">Content Object Record ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e102 "><code>ssot__ContentObjectRecordId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d7007e96 ">Email Engagement</td>

                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e99 ">Bulk Email Message ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e102 "><code>ssot__BulkMessageId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e99 ">Engagement Channel ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e102 "><code>ssot__EngagementChannelId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e99 ">Engagement Channel Action ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e102 "><code>ssot__EngagementChannelActionId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e99 ">Engagement Date Time</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e102 "><code>ssot__EngagementDateTm__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e99 ">Flow Element Run ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e102 "><code>ssot__FlowElementRunId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e99 ">Individual ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e102 "><code>ssot__IndividualId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e99 ">Personalization Request ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e102 "><code>ssot__PersonalizationRequestId__c</code></td>

              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e99 ">Recipient Message ID</td>

                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7007e102 "><code>ssot__RecipientMessageId__c</code></td>

              </tr>
            </tbody>
          </table>
    
    Here's a sample profile data graph:
    
    ![Image showing a profile data graph configured for a Maximize Email Clicks recommender.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_setup_profile_dg_max_email_clicks.png)
6. Add the direct or related attributes that you want to use for decision targeting or recommendation filters.
7. Add the Data 360 segments or insights that you want to use when making targeting decisions.
8. To review the structure of the JSON blob, click **Preview**.
9. Save and build the data graph.