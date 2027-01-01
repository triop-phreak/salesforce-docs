---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: afd1d510e56d61aa0cc8632034134a4ba3e281f62d1186448307a13391f09cdf
title: Threshold Evaluation for Binary Classification Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_metrics_threshold_evaluation_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_threshold_evaluation_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5094ecf9a83e2dd68236fbcfa4a843ca17459e5481037df54115a0ad392a0597
description: Threshold Evaluation helps you optimize the threshold value for a model. The threshold value tells your model how to classify a binary outcome. If the calculated probability is above the threshold value, Einstein classifies the outcome one way (such as True or Positive). If the calculated probability is below the threshold value, Einstein classifies the outcome the other way (such as False or Negative).
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Threshold Evaluation for Binary Classification Use Cases

Threshold Evaluation helps you optimize the threshold value for a model. The threshold value tells your model how to classify a binary outcome. If the calculated probability is above the threshold value, Einstein classifies the outcome one way (such as True or Positive). If the calculated probability is below the threshold value, Einstein classifies the outcome the other way (such as False or Negative).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## Navigate to Threshold Evaluation

In Performance, click **Threshold Evaluation**.

![Threshold Evaluation tab, showing the tradeoff between true and false positives](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_metrics_threshold_evaluation_category.png)

## Metrics on the Threshold Evaluation Tab

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.068437180796735%">
          <col style="width:72.93156281920328%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199494e63">Metric</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d199494e66">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d199494e63 ">
              <strong class="uicontrol">Controls</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199494e66 ">
              <p>You can set an optimal threshold that represents the cutoff for the two
                outcomes you are predicting. To change the selected threshold value:</p>
              <ul>
                <li><strong class="uicontrol">Threshold Value</strong>: Drag the slider to set the
                  threshold.</li>
                <li><strong class="uicontrol">Optimize a Specific Metric</strong>: Select a common metric from
                  the list.</li>
                <li><strong class="uicontrol">Cost Ratio</strong>: To let Einstein Discovery pinpoint an
                  optimized threshold, specify a cost ratio (the ratio between the false positives
                  and false negatives).</li>
              </ul>
              <p style="margin-bottom:0;">The <strong class="uicontrol">Threshold Value</strong> value reflects your selection. In
                the ROC graph, the blue dot moves to the corresponding location on the Actual Model
                line that represents the threshold value along the ROC curve.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d199494e63 ">
              <strong class="uicontrol">ROC Curve</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199494e66 ">
              <p>Receiver Operating Characteristic Curve. Displays the performance measurement
                at various threshold settings. ROC is a probability curve and AUC (Area Under the
                Curve) represents the degree or measure of separability. This chart shows how well
                the model is able to distinguish between classes.</p>
              <ul>
                <li>Y-axis: True Positive Rate: TPR = TP / (TP + FN)</li>
                <li>X-axis: False Positive Rate&gt;: FPR = FP / (FP + TN)</li>
                <li>Model (blue line)</li>
                <li>No Model (gray line)—the same as random chance</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d199494e63 ">
              <strong class="uicontrol">Number of Rows</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199494e66 ">Number of rows in the training data.</td>

          </tr>
          <tr class="">
            <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d199494e63 ">
              <strong class="uicontrol">AUC</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d199494e66 ">Area Under the Curve. Represents the rate of correct classification by
              a logistic model. An AUC of 0.5 means that the model performs no better than random
              guessing. An AUC of 1.0 means that the model correctly classifies data 100% of the
              time, which can indicate data leakage.</td>

          </tr>

        </tbody>
      </table>

#### See Also

- [Metrics for Binary Classification Use Cases](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_category.htm&release=264.0.0&type=5 "The binary classification use case is based on text (categorical) variables with binary outcomes. Model Performance shows quality statistics associated with logistic regression models.")