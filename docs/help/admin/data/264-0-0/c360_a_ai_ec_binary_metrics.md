---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffd569384b5ecae3acc7bfacf80f49aa4a9ded4876e5017ee8c7b17e377a0b25
title: Binary Classification Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_ec_binary_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_ec_binary_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab21eb555eec0b82ac989cf6a8119bf884c197a89226d3d22f6b75be581a9e72
description: Metrics for binary classification help evaluate the performance of a model that categorizes data into two classes.
products:
  - Data 360
release: "264"
---
# Binary Classification Metrics

Metrics for binary classification help evaluate the performance of a model that categorizes data into two classes.

## Accuracy

In addition to the overall accuracy score using AUC, there are two additional metrics for understanding the accuracy of a binary classification model.

![Model accuracy tile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_evaluate_model_quality_threshold.png)

View how often the model makes correct and incorrect predictions (1). See the threshold cutoff point for how predictions are classified between classes (2).

## Confusion Matrix

Use the confusion matrix to evaluate the tradeoffs between different error types based on the threshold value. The chart displays how many times the model correctly and incorrectly classifies observations at the associated threshold.

![Confusion matrix chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_binary_metrics_confusion_matrix.png)

## ROC Curve

The Receiver Operating Characteristic (ROC) curve displays the performance measurement at various threshold settings. ROC is a probability curve and AUC (Area Under the Curve) quantifies the degree of separability. Use the chart to see how effectively the model can differentiate between classes.

![ROC curve chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_binary_metrics_roc.png)

## Gain and Lift

Gain and Lift charts show the benefit of the model. Using a portion of the data that’s scored and ranked for analysis, the charts measure results obtained with the model compared to random guessing without a model. The greater the gain and the higher the lift, the more effective the model.

![ROC curve chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_binary_metrics_gainlift.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:27.068437180796735%">
            <col style="width:72.93156281920328%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98649e102">
                <strong class="uicontrol">Chart</strong>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98649e108">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Chart" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e102 ">Gain</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e108 ">
                <p>The gain chart plots the total positive rate, or gain, by percentage of the data.
                  The closer the model line is to theoretical exactness (perfect model) and the
                  further it is from random guessing (no model), the greater the gain. Gain can be
                  used to prioritize your organization’s resources.</p>
                <p style="margin-bottom:0;">For example, if a model has 80% gain at 20% of the data, then 80% of the target
                  can be reached with the top 20% of the data.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Chart" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e102 ">Lift</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e108 ">
                <p>The lift chart plots the improvement ratio, or lift, by percentage of the data.
                  Better models have higher lifts.</p>
                <p style="margin-bottom:0;">For example, if a model has 2.5 lift at 20% of the data, then results with the
                  model are 2.5 times better in the top 20% of the data than without.</p>
              </td>

            </tr>
          </tbody>
        </table>

## 4-Fold Cross Validation Results

The 4-fold cross-validation approach mitigates sampling bias during the model validation process. In this method, the data is randomly divided into four separate partitions of equal size, and the model undergoes four test passes (folds). During each pass, three partitions serve as the training data, while the remaining one serves as the test data. By completing four test passes, each partition is used once as the validation data and three times as part of the training data, ensuring a comprehensive evaluation. Refer to the table of validation results to examine metrics corresponding to each fold of the data.

![Cross validation metrics table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_binary_metrics_4fold_cross_validation.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:17.36111111111111%">
            <col style="width:82.63888888888889%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98649e175">Metric</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98649e178">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e175 ">Number of records</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e178 ">
                <p>Total number of observations. The meaning of a value varies per column.</p>
                <ul>
                  <li>For the <strong class="uicontrol">Training Data</strong> and <strong class="uicontrol">Validation
                      Data</strong> columns, the numbers are the same. This value represents the
                    total number of observations in the entire data used in the creation of the
                    model.</li>
                  <li>For the <strong class="uicontrol">Fold #</strong>1 through <strong class="uicontrol">Fold #4</strong>
                    columns, this value represents how many observations fell in that fold
                    (approximately 25% of the entire data).</li>
                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e175 ">AUC</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e178 ">
                <p>The Area Under the Curve (AUC) represents the rate of correct classification by a
                  logistic model.</p>
                <ul>
                  <li>0.5 means that the model performs no better than random guessing. </li>

                  <li>1.0 means that the model correctly classifies data 100% of the time, which can
                    indicate data leakage.</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e175 ">GINI</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e178 ">The Gini Index quantifies how closely this logistic model performs to a
                theoretically best possible model.</td>

            </tr>

          </tbody>
        </table>

## Other Metrics

Consider other metrics that are commonly used to evaluate model quality.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:17.36111111111111%">
            <col style="width:82.63888888888889%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98649e266">Metric</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98649e269">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e266 ">Accuracy</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e269 ">
                <p>Accuracy measures the proportion of outcomes that the model predicted correctly
                  (true positives and true negatives).</p>
                <ul>
                  <li>Use to evaluate the overall classification performance of a model.</li>
                  <li>The range is from 0 to 1, with a higher value indicating better performance. </li>
                  <li>It's calculated as <code>(True Negative+True
                      Positive)/(True Negative+False Negative+True Positive+False
                      Positive).</code></li>
                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e266 ">F1 Score</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e269 ">
                <p>F1 score is the harmonic average of the positive predictive value (precision) and
                  the true positive rate (recall). </p>
                <ul>
                  <li>Use to evaluate the overall performance of a binary classification model,
                    particularly when it's equally important to minimize false positives and false
                    negatives.</li>

                  <li>The range is from 0 to 1, with a higher value indicating better
                    performance.</li>

                  <li>It’s calculated as 2*<code>(Positive Predicted Value*True Positive
                      Rate)/(Positive Predicted Value+True Positive Rate)</code>.</li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e266 ">False Negatives</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e269 ">The number of predicted negatives that are actually positive.</td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e266 ">False Negative Rate</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e269 ">
                <p>False Negative Rate (FNR, also called type II error or miss rate) is the
                  proportion of predicted false negatives among all the actual positives. </p>
                <ul>
                  <li>Use to evaluate how often a classification model incorrectly classifies
                    positives as negatives, or when it's important to minimize false negative
                    errors.</li>
                  <li>The range is from 0 to 1, with a lower value indicating better
                    performance.</li>
                  <li>It's calculated as <code>False Negative/(False
                      Negative+True Positive)</code>.</li>
                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e266 ">False Positives</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e269 ">The number of predicted positives that are actually negative.</td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e266 ">False Positive Rate</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e269 ">
                <p>False Positive Rate (FPR, also called type I error, false alarm ratio, or
                  fallout) is the number of predicted false positives among all the actual negatives.</p>
                <ul>
                  <li>Use to evaluate how often a classification model incorrectly classifies
                    negatives as positives, or when it's important to minimize false positive
                    errors.</li>
                  <li>The range is from 0 to 1, with a lower value indicating better performance. </li>
                  <li>It's calculated as <code>False Positive/(False
                      Positive+True Negative)</code>.</li>
                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e266 ">Informedness</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e269 ">
                <p>Informedness (also called Youden's J statistic) measures how well the model
                  predicts both positives and negatives.</p>
                <ul>
                  <li>Use to evaluate the overall performance of a binary classification model,
                    particularly when it's equally important to classify true positives and true
                    negatives.</li>
                  <li>The range is from -1 to 1, with 1 indicating perfect performance, 0 indicating
                    random performance, and -1 indicating perfect inverse performance.</li>
                  <li>It's calculated as <code>True Positive Rate+True
                      Negative Rate-1</code>.</li>
                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e266 ">Markedness</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e269 ">
                <p>Markedness measures the trustworthiness of positive and negative predictions by
                  the model.</p>
                <ul>
                  <li>Use to evaluate the overall performance of a binary classification model,
                    particularly when it's important to separately assess the performance for
                    positives and negatives.</li>
                  <li>The range is from -1 to 1, with 1 indicating perfect performance, 0 indicating
                    random performance, and -1 indicating perfect inverse performance.</li>
                  <li>It's calculated as <code>Positive Predicted
                      Value+Negative Predicted Value-1</code>.</li>
                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e266 ">MCC</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e269 ">
                <p>The Matthews Correlation Coefficient (MCC) provides a more even representation
                  of the four parts of the confusion matrix than other metrics.</p>
                <ul>
                  <li>Use to evaluate overall performance, particularly when there's imbalanced
                    data.</li>
                  <li>The range is from -1 to 1, with 1 indicating perfect performance, 0 indicating
                    random performance, and -1 indicating perfect inverse performance.</li>
                  <li>It's calculated as <code>(True Positive*True
                      Negative-False Positive*False Negative )/square root((True Positive+False
                      Positive)*(True Positive+False Negative)*(True Negative+False Positive)*(True
                      Negative+False Negative))</code>. </li>
                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e266 ">Negative Predictive Value</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e269 ">
                <p>Negative Predictive Value (NPV) is the proportion of actual negatives among all
                  the predicted negatives. </p>
                <ul>
                  <li>Use to evaluate how well a classification model predicts negative instances,
                    or when it's important to minimize false negatives.</li>
                  <li>The range is from 0 to 1, with a higher value indicating better
                    performance.</li>
                  <li>It's calculated as <code>True Negative/(True
                      Negative+False Negative)</code>.</li>
                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e266 ">Positive Predictive Value (Precision)</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e269 ">
                <p>Positive Predictive Value (PPV, also called precision) is the proportion of
                  actual positives among all the predicted positives.</p>
                <ul>
                  <li>Use to evaluate how well a classification model predicts positive instances,
                    or when it's important to minimize false positives.</li>
                  <li>The range is from 0 to 1, with a higher value indicating better
                    performance.</li>
                  <li>It's calculated as <code>True Positive/(True
                      Positive+False Positive)</code>.</li>
                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e266 ">True Negatives</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e269 ">The number of predicted negatives that are actually negative.</td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e266 ">True Negative Rate (Specificity)</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e269 ">
                <p>True Negative Rate (TNR, also called specificity) is the proportion of
                  predicted negatives among all the actual negatives.</p>
                <ul>
                  <li>Use to evaluate how often a classification model correctly classifies
                    negatives, or when it's important to correctly identify negative instances. </li>
                  <li>The range is from 0 to 1, with a higher value indicating better performance. </li>
                  <li>It's calculated as <code>True Negative/(True
                      Negative+False Positive)</code>.</li>
                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e266 ">True Positives</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e269 ">The number of predicted positives that are actually positives.</td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e266 ">True Positive Rate (Sensitivity, Recall)</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d98649e269 ">
                <p>True Positive Rate (TPR, also called sensitivity or recall) is the proportion
                  of predicted positives among all the actual positives. </p>
                <ul>
                  <li>Use to evaluate how often a classification model correctly classifies
                    positives, or when it's important to correctly identify positive instances.</li>
                  <li>The range is from 0 to 1, with a higher value indicating better
                    performance.</li>
                  <li>It's calculated as <code>True Positive/(True
                      Positive+False Negative)</code>.</li>
                </ul>
              </td>

            </tr>

          </tbody>
        </table>