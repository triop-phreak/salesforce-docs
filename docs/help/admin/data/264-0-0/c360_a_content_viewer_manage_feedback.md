---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26028ecd04c2a517a96b6ff6974fab3d3ecb3ce77e83387c09c641e65e5d1687
title: Manage Feedback
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_content_viewer_manage_feedback.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_manage_feedback.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bba40f4eba0f16fe8369b55d5ce760c4a293d636b163d937f8f679ff794b1902
description: Help authors improve documentation accuracy by reporting issues directly in Content Viewer. You can submit feedback on an entire article or highlight a specific section of text. Note that submitted feedback can't be edited or deleted.
products:
  - Data 360
release: "264"
---
# Manage Feedback

Help authors improve documentation accuracy by reporting issues directly in Content Viewer. You can submit feedback on an entire article or highlight a specific section of text. Note that submitted feedback can't be edited or deleted.

### Required Editions

Your org must have Enterprise Knowledge, or Data Cloud from Winter '27.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d255205e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d255205e74 ">To send feedback</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d255205e74 ">Any user on Salesforce or an Experience Cloud site. Guest users cannot leave
              feedback.</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d255205e74 ">To review received feedback</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d255205e74 ">Data Cloud Architect</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: CRM Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_crm_connector.htm&language=en_US)

## Submit Feedback

Help authors improve documentation accuracy by reporting issues directly in Content Viewer. You can submit feedback on an entire article or highlight a specific section of text. Note that submitted feedback can't be edited or deleted.

To leave feedback, your org must have Enterprise Knowledge, or Data Cloud from Winter '27 and make sure that you have the Data Cloud Provisioning license. In addition you must be signed in to Salesforce or an Experience Cloud site. Guest users can’t submit feedback.

1. Using any of the methods to access an article, Open the Content Viewer.
2. Determine the extent of feedback you want to provide.
    1. To submit feedback on a specific selection, highlight the text. OR
    2. To submit feedback on the entire article, leave the text unselected.
3. Select **Give Feedback**.
4. In the feedback window, select the options that describe the issue, and enter details to provide context for the author.
5. Select **Submit**.

## Collect and Review Feedback Using the CRM Connector

Salesforce Admins can use the CRM connector to collect feedback. Once ingested, you can analyze the feedback.

Feedback doesn't sync to Data 360 automatically. To ingest feedback records, create a data stream with the CRM connector over the custom Base Platform Object.

1. In Data 360, go to **Data Streams** and click **New**.
2. Select **Salesforce CRM** as the source and choose the connection.
3. Find and select the feedback object (`DataHarmonizedUserFdbk`, label may differ).
4. Select the fields to ingest.
5. Set the category and primary key, then choose a refresh schedule.
6. Deploy the data stream, then confirm the records appear in the resulting data lake object (DLO).