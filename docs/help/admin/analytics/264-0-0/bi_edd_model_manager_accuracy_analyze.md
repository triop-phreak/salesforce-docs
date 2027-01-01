---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 772ce359420983ab0ec17464634be3154a272990699007f0bf2b9a5764312200
title: Analyze Prediction Accuracy with the Einstein Accuracy Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_manager_accuracy_analyze.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_accuracy_analyze.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20c2a79f65e18c8107198c4f83754c8135b4b042b0837848fbc595709f24789c
description: The Einstein Accuracy Analytics app helps you monitor how well your models predict actual outcomes over time.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Analyze Prediction Accuracy with the Einstein Accuracy Analytics App

The Einstein Accuracy Analytics app helps you monitor how well your models predict actual outcomes over time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16523e36">Permission Sets
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16523e36 ">To create and manage the Einstein Discovery for Sales app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16523e36 ">CRM Analytics Plus Admin permission set</td>


          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16523e36 ">To use the Einstein Discovery for Sales app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16523e36 "> CRM Analytics Plus User permission set</td>

          </tr>
        </tbody>
      </table>

Use insights from the Accuracy Analytics app to fine-tune your models and produce better predictions. Set up the app in the Model Manager, then run it to view a dashboard with accuracy metrics and a trend chart. They help you assess the accuracy of any prediction configured for performance monitoring. You can monitor prediction accuracy for both logistic and linear regressions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The Einstein Accuracy Analytics App isn't compatible with high-volume prediction writeback.

- **[Create the Accuracy Analytics App for a Prediction Definition](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_accuracy_analyze_create.htm&release=264.0.0&type=5)**  
    To analyze accuracy for a prediction, you first set up Accuracy Analytics, which you use to analyze and display prediction accuracy.
- **[View the Accuracy Analytics App for a Prediction Definition](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_accuracy_analyze_view.htm&release=264.0.0&type=5)**  
    After creating Accuracy Analytics, view its dashboard to see prediction accuracy metrics and a chart.