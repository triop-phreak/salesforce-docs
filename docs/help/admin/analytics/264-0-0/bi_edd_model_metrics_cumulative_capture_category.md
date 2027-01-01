---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 799cf6d7878fb86f2f8dba82e7f81214630faaea047101d4c6f0cb4023fe92c1
title: Gain and Lift Charts for Binary Classification Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_metrics_cumulative_capture_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_cumulative_capture_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81c8f0731498a05370899e78eaa38c5d7b2905a0b541a5dc8d06c1559fc26947
description: The Gain and Lift charts help you evaluate your model’s ability to predict outcomes and understand the benefit of the model. Using a portion of the data that’s scored and ranked for analysis, the charts measure results obtained with the model compared to random guessing without a model. The greater the gain and the higher the lift, the more effective the model.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Gain and Lift Charts for Binary Classification Use Cases

The Gain and Lift charts help you evaluate your model’s ability to predict outcomes and understand the benefit of the model. Using a portion of the data that’s scored and ranked for analysis, the charts measure results obtained with the model compared to random guessing without a model. The greater the gain and the higher the lift, the more effective the model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## Navigate to the Gains and Lift Chart Tab

In Performance, click **Model Evaluation**, then **Gain and Lift**.

## Gain

The Gain chart plots gain against the percentage of ranked data for the model. The closer the model line is to the perfect model, and the further it is from no model, the greater the gain. The greater the gain, the better the model.

The model prioritizes the high probability cases, resulting in more positive outcomes in the initial actions.

![Gains and Lift Chart tab, showing a cumulative gains chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_metrics_cumulative_capture_category_gains.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.068437180796735%">
          <col style="width:72.93156281920328%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90564e56">Gain Chart</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90564e58">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Gain Chart" class="slds-cell-wrap" style="vertical-align:top;" headers="d90564e56 ">Percentage of Ranked Data (x-axis)</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90564e58 ">
              <p>Percentile of the cumulative data fraction.</p>
              <p>Hover
                over a data point to see details.</p>
              <div style="text-align:left;"><img style="width:300px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_metrics_cumulative_capture_category_gains_hover.png" alt="Popup with details about the X and Y coordinates for a data point"></div>
              <p style="margin-bottom:0;">For example, a 0.3 percentage of ranked
                data equates to the top decile, or the 30% of
                records with the highest scores.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Gain Chart" class="slds-cell-wrap" style="vertical-align:top;" headers="d90564e56 ">Gain (y-axis)</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90564e58 ">
              <p>The total positive rate, or the cumulative number
                of desired outcomes. Represents the percentage of
                all desired outcomes captured by that
                percentile.</p>
              <p style="margin-bottom:0;">Use gain to prioritize your
                organization’s resources. For example, a 0.8 gain
                at a 0.2 percentage of ranked data means that 80%
                of all of your targets (desired outcomes) are
                found in the top 20% of model scores.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Gain Chart" class="slds-cell-wrap" style="vertical-align:top;" headers="d90564e56 ">No Model</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90564e58 ">Results without a model, or from random
              guessing.</td>
          </tr>
          <tr class="">
            <td data-label="Gain Chart" class="slds-cell-wrap" style="vertical-align:top;" headers="d90564e56 ">Model</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90564e58 ">Results from the model. Is based on the data in the
              CRM Analytics dataset that Einstein Discovery used
              to validate the model’s performance.</td>
          </tr>
          <tr class="">
            <td data-label="Gain Chart" class="slds-cell-wrap" style="vertical-align:top;" headers="d90564e56 ">Perfect Model</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90564e58 ">Results from a theoretically perfect model.</td>
          </tr>
        </tbody>
      </table>

## Lift

The lift chart plots the cumulative improvement ratio by the percentage of ranked data. The steeper the slope, the higher the lift. The higher the lift, the better the model.

The model prioritizes the high probability cases, resulting in more positive outcomes in the initial actions.

![Cumulative capture chart, showing a lift curve relative to a random chance line](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_metrics_cumulative_capture_category_capture.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.068437180796735%">
          <col style="width:72.93156281920328%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90564e113">Lift Chart</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90564e115">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Lift Chart" class="slds-cell-wrap" style="vertical-align:top;" headers="d90564e113 ">Percentage of Ranked Data (x-axis)</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90564e115 ">
              <p>Percentile of the cumulative data fraction.</p>
              <p>Hover
                over a data point to see details.</p>
              <div style="text-align:left;"><img style="width:300px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_metrics_cumulative_capture_category_capture_hover.png" alt="Popup with details about the X and Y coordinates for a data point"></div>
              <p style="margin-bottom:0;">For example, a 0.2 percentage of ranked
                data equates to the top decile, or the 20% of
                records with the highest scores.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Lift Chart" class="slds-cell-wrap" style="vertical-align:top;" headers="d90564e113 ">Lift (y-axis)</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90564e115 ">
              <p>The total positive rate, or the cumulative number
                of desired outcomes.</p>
              <p style="margin-bottom:0;">Use lift to measure
                efficiency. For example, if your model has 2.5
                lift at 0.2 of the data, then results of the model
                are 2.5 times better in the top 20% of the data
                than without a model.</p>
            </td>
          </tr>
        </tbody>
      </table>

#### See Also

- [Metrics for Binary Classification Use Cases](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_category.htm&release=264.0.0&type=5 "The binary classification use case is based on text (categorical) variables with binary outcomes. Model Performance shows quality statistics associated with logistic regression models.")