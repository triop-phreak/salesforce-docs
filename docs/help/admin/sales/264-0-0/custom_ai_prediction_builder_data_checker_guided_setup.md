---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efa087af6516bc310ecf847b422d781c3e7c00eaa6dc0303da99a1c745460b24
title: Check Your Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_prediction_builder_data_checker_guided_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_prediction_builder_data_checker_guided_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfa6a6b24f0d83a5735f7e9ff6d0adb4941e1ab1972eb16ae093e53ee7e84367
description: Data Checker automatically validates your data and alerts you as you build a prediction. It provides feedback in real time so you can catch issues early.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Check Your Data

Data Checker automatically validates your data and alerts you as you build a prediction. It provides feedback in real time so you can catch issues early.

Data Checker sits at the top of each Einstein Prediction Builder page. It gives you a snapshot of your data and how many records you have at each stage of the build process. If you need to, adjust your settings for more records before building.

Check your data at these milestones when you build a prediction.

- After you select an object to predict and segment your dataset.
- After you build a filter-based prediction and define yes and no example values (example set).
- After you define your records to predict (prediction set).
- On the review page before you build.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="How Data Checker Works">
      <caption>How Data Checker Works</caption>
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4543e64">Status</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4543e67">What Data Checker Does</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4543e70">Example </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4543e73">Action</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4543e64 ">Success </td>

          <td data-label="What Data Checker Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d4543e67 ">
            <p style="margin-bottom:0;">After saving your settings, Data Checker shows a check mark. It checks your object,
              segment, example records, and records to predict, and finds that you have enough
              unique records on your object.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d4543e70 ">
            <p style="margin-bottom:0;">You’re predicting the likelihood that an opportunity closes by the end of the year.
              Your dataset has 1,000 Opportunity object records and 800 Yes and No Example records
              that Einstein can learn from. It has 400 records to predict. Because you met the
              minimum record count for each stage of the build process, Data Checker indicates
              that it can build successfully.</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d4543e73 ">
            <p style="margin-bottom:0;" dir="ltr">Your current data settings are sufficient to build the prediction.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4543e64 ">Unknown</td>

          <td data-label="What Data Checker Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d4543e67 ">
            <p style="margin-bottom:0;">After saving your settings, Data Checker was unable to get an accurate record
              count. You can still build a prediction, or you can contact Salesforce Support to
              resolve the issue.</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d4543e70 ">
            <p>You add complex filter conditions, which narrow your Yes and No example
              records.</p>
            <p style="margin-bottom:0;">After applying too many filters, you end up with a narrow dataset and don’t have
              enough object records. </p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d4543e73 ">
            <p>Build your prediction. </p>
            <p style="margin-bottom:0;">If Data Checker can’t evaluate whether you have sufficient data, an error appears
              in the scorecard after modeling is complete.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4543e64 ">Error</td>

          <td data-label="What Data Checker Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d4543e67 ">After saving your settings, Data Checker found that your object didn’t have
            enough records to build a prediction.</td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d4543e70 ">
            <p style="margin-bottom:0;">You have enough total example records, but you don’t have enough Yes example
              records.</p>
          </td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d4543e73 ">Adjust your example records so that you meet the minimum record requirement to
            build a prediction.</td>

        </tr>
      </tbody>
    </table>