---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f85c6e00a6c7c3587f1376ba1622c794166f8c6061adf3f186e4b0d40150a5a
title: Verify Your Predictive Scoring Referral Management Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_predictive_scoring_verify_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_verify_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c6cfda6c28fb358f81f91b5da0aa93ea5777a1568d19ad6212661edc600ce01
description: To confirm that scores reach your referral coordinators, check each piece of the scoring pipeline in order, and fix any failed check before you continue.
products:
  - Health
release: "264"
---
# Verify Your Predictive Scoring Referral Management Setup

To confirm that scores reach your referral coordinators, check each piece of the scoring pipeline in order, and fix any failed check before you continue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: Lightning Experience</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions
              with Health Cloud and Data Cloud</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Each piece of the pipeline feeds the next. Data 360 holds the batch data transforms, the AI model, and the scoring data. Health Cloud holds the final **Referral Score** on the clinical service request.

## Check That Clinical Service Request Data Is in the DMOs

To confirm that the data kit loaded your data, browse the `ClinicalServiceRequest` DMO.

1. In Data 360, open **Data Explorer**.
2. Choose your data space.
3. Select the `Clinical Service Request` DMO, and browse its records.
4. Confirm that the DMO contains at least 400 records, which the model requires for training.

If the DMO is empty, the data streams haven't finished. Return to [Install the Health Cloud Scoring Data Kit](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_data_kit.htm&release=264.0.0&type=5 "To give the scoring model the clinical service request data it reads, deploy the Health Cloud Scoring data kit in Data Cloud.").

## Check That Both Batch Data Transforms Ran

To confirm that Data 360 prepared the training and scoring data, check the last run status of each batch data transform.

1. In Data 360, open the **Data Transforms** tab.
2. Find the two transforms that the template created. Their type is **Batch**.
3. For each transform, confirm that the last run status is **Success**.
4. If a transform hasn't run, run it manually from the **Data Transforms** tab.

The two transforms work like this:

- **Training transform:** Reads resolved requests, calculates the features and the accepted or not-accepted label, and writes the results to `ClinicalServiceRequestTrainingData`.
- **Scoring transform:** Reads the requests to score, calculates the same features, calls the model, and writes the predicted score to `ClinicalServiceRequestScoringData`.

The custom filters that you set when you installed the template control which requests each transform reads.

## Check That the Model is Active

To confirm that the model can score requests, check its status in Model Builder.

1. In Data 360, open **Model Builder**. Model Builder is part of Einstein Studio.
2. Open the model that the template created. You can review its status, versions, and metrics.
3. Confirm that the status is **Active**.

The model is a binary classification model that produces a derived score from 0 to 100. If the status stays at **Activating**, the training label usually contains only one value, such as all accepted or none accepted. See [Predictive Scoring for Referral Management Troubleshooting](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_troubleshooting.htm&release=264.0.0&type=5 "To fix a setup problem, find the installation phase that failed, and then apply the matching resolution.").

## Check That the App Installed

To confirm that the template installed without errors, review the install history in App Hub.

1. From Setup, find and select **App Hub**.
2. Open **App Install History**.
3. Find the install for the template, and confirm that it succeeded.

The generated app holds the batch data transforms, the model definition, and related metadata. If the install failed, App Install History shows the errors and when they occurred. To keep the partial assets from a failed install so you can inspect them, turn on **Save Assets** and install the template again.

## Check That Scores are in the Scoring DMO

To confirm that the model produced scores, look at the scoring DMO. At this point, the scores are in Data 360 and not yet in Health Cloud.

1. In Data 360, open **Data Explorer**.
2. Open `ClinicalServiceRequestScoringData`.
3. Confirm that `DerivedScore_prediction__c` contains numeric values from 0 to 100.

If the field is empty, confirm that the model is active and then confirm that the scoring transform ran.

## Check That Referral Score Appears on the Clinical Service Request

To confirm that the score reaches your referral coordinators, check the clinical service request in Health Cloud.

1. In Data 360, confirm that the last run of the Copy Field Enrichment succeeded.
2. In Health Cloud, open a scored clinical service request.
3. Check the **Referral Score** field. The value should match the `DerivedScore_prediction__c` in the scoring DMO.

If the scoring DMO has a score but the clinical service request doesn't, check the integration user's permissions.