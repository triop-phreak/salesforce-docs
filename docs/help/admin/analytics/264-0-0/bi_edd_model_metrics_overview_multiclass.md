---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adc39e6735917372e8fe2844096bf56395862bda6efe269b94e3fca2c509f56b
title: Overview Tab for Multiclass Classification Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_metrics_overview_multiclass.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_overview_multiclass.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4213d1ff8b3a4aedefd01075437597aea11c072480a1836e012373d16a22d4c0
description: The Overview tab shows an at-a-glance summary of your model’s quality.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Overview Tab for Multiclass Classification Use Cases

The Overview tab shows an at-a-glance summary of your model’s quality.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

## Navigate to the Overview Tab

In Performance, click **Overview**.

![Overview tab showing, sections on path to deployment and training data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_metrics_overview_multiclass.png)

## Path to Deployment

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:19.193857965451055%">
          <col style="width:80.80614203454894%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122586e54">Area</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122586e57">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d122586e54 ">
              <strong class="uicontrol">Review Model
                Accuracy</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122586e57 ">
              <p>To view a model’s accuracy for a given class,
                select the class from the list. The AUC (Area Under
                the Curve) measures the model’s rate of correct
                classification for the selected class.</p>
              <p>Range:</p>
              <ul>
                <li>0.5 means that the model performed no better
                  than random guessing.</li>
                <li>1.0 means that the model correctly classified
                  the data 100% of the time. An AUC of 1.0 is
                  suspect because it can indicate data leakage: the
                  data used to train your model includes one or more
                  columns that contain the information that you are
                  trying to predict.</li>
              </ul>
              <p style="margin-bottom:0;">Click <strong class="uicontrol">View Model
                  Evaluation</strong> to see the <a href="https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_model_evaluation_multiclass.htm&amp;release=264.0.0&amp;type=5" title="The Model Evaluation tab provides information about a model’s performance and cross-validation results.">Model Evaluation Tab for Multiclass Classification Use Cases</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Area" class="slds-cell-wrap" style="vertical-align:top;" headers="d122586e54 ">
              <strong class="uicontrol">Assess Deployment
                Readiness</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122586e57 ">
              <p>Summarizes the results of quality tests on the
                training data, certain model metrics, and validation.</p>
              <ul>
                <li><strong class="uicontrol">Model quality check</strong>:
                  Indicates whether issues exist.</li>
                <li><strong class="uicontrol">Data Alerts</strong>: Indicates
                  the number of unresolved data issues associated
                  with this model.</li>
              </ul>
              <p style="margin-bottom:0;">Click <strong class="uicontrol">View All Alerts</strong> to
                <a href="https://help.salesforce.com/s/articleView?id=analytics.bi_edd_quality_alert.htm&amp;release=264.0.0&amp;type=5" title="Einstein Discovery displays quality alerts when it detects issues in your training data, your model’s quality metrics, or during cross-validation.">Handle Quality Alerts</a>.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Training Data and the Model

The **Distribution of Outcome Variable** chart shows the distribution of outcome values in the training data for each class.

#### See Also

- [Metrics for Multiclass Classification Use Cases](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_metrics_multiclass.htm&release=264.0.0&type=5 "The multiclass classification use case is based on categorical variables with 3–10 possible outcomes. The Model Metrics tabs show quality statistics associated with multiclass models.")