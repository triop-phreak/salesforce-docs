---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f4b1fafbdafefee1f19fef9c87dfe67deb7b1c61d45dcf57a981ffafc333188
title: Regression Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_ec_regression_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_ec_regression_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1155928395fa8e4f1b61ca74937820fe8a05abb3e9d943378eb055a51509110
description: Metrics for regressions help evaluate the performance of a model that predicts numerical values for continuous data.
products:
  - Data 360
release: "264"
---
# Regression Metrics

Metrics for regressions help evaluate the performance of a model that predicts numerical values for continuous data.

## Predicted vs Actual

The predicted vs actual scatter plot contrasts the predicted results of the model against the actual data results. The proximity of the points to the diagonal line indicates the accuracy of the model, with closer points representing higher accuracy.

![Predicted versus actual chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_regression_metrics_predicted_actual.png)

## Residuals

The scatter plot of residuals shows the variance between the actual and predicted values, known as residuals, in relation to predicted values. Ideally, the points should appear randomly scattered. On the y-axis, positive values indicate predictions that were too low, negative values indicate predictions that were too high, and values at zero indicate predictions that were exactly correct.

![Residuals chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_regression_metrics_residuals.png)

## 4-Fold Cross Validation Results

The 4-fold cross-validation approach mitigates sampling bias during the model validation process. In this method, the data is randomly divided into four separate partitions of equal size, and the model undergoes four test passes (folds). During each pass, three partitions serve as the training data, while the remaining one serves as the test data. By completing four test passes, each partition is used once as the validation data and three times as part of the training data, ensuring a comprehensive evaluation. Refer to the table of validation results to examine metrics corresponding to each fold of the data.

![Cross validation metrics table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_ec_regression_metrics_4fold_cross_validation.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:17.36111111111111%">
            <col style="width:82.63888888888889%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100452e84">Metric</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100452e87">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d100452e84 ">Number of records</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100452e87 ">
                <p>Total number of observations. The meaning of a value varies per column.</p>
                <ul>
                  <li>For the <strong class="uicontrol">Training Data</strong> and <strong class="uicontrol">Validation
                      Data</strong> columns, the numbers represent the total number of
                    observations in the entire data used in the creation of the model for training
                    and validation, respectively.</li>
                  <li>For the <strong class="uicontrol">Fold #</strong>1 through <strong class="uicontrol">Fold #4</strong>
                    columns, this value represents how many observations fell in that fold
                    (approximately 25% of the entire data).</li>
                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d100452e84 ">R<sup>2</sup></td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100452e87 ">
                <p><em>R<sup>2</sup></em> measures the model's ability to explain variation in the
                  outcome, which is an indicator of how predictive the model is.</p>
                <p>Range:</p>
                <ul>
                  <li>0 means that the model is not able to explain any variability in the outcome
                    (random chance).</li>
                  <li>1 means that the model explains all of the variability (perfect model).</li>
                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d100452e84 ">MAE</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100452e87 ">Mean Absolute Error. Measures the absolute difference between the actual value
                and the prediction. All differences are weighted equally in this average, which
                means that it is not as sensitive to outliers as MSE.</td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d100452e84 ">MSE</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100452e87 ">Mean Squared Error. Measures the average squared error of the model’s
                predictions. MSE computes the square difference between the observed (actual)
                outcome and the predicted values, and then averages them.</td>

            </tr>
            <tr class="">
              <td data-label="Metric" class="slds-cell-wrap" style="vertical-align:top;" headers="d100452e84 ">RMSE</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100452e87 ">Root Mean Squared Error. Represents the square root of MSE. RMSE measures the
                difference between the values predicted by the model and the observed (actual)
                values. You can think of this value as the “standard deviation of errors.”</td>

            </tr>

          </tbody>
        </table>