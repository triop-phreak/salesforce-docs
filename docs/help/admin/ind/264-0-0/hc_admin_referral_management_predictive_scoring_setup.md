---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e891fc0bf6286c3dfa51c2bcb2291ba4c5dabeb5e92cf5de8cb1a6830e814e8e
title: Set Up Predictive Scoring for Referral Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_predictive_scoring_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e510dbf593e34a3fa3f68c24a7ed5b3aa515fd07475567d7ed04c099623d07d
description: Prioritize incoming clinical service requests by using a score that Data 360 calculates and writes back to Health Cloud. To support predictive scoring for referral management, install the Health Cloud Scoring data kit, verify data in the referral management data model objects (DMOs), and then configure write-back from Data Cloud to the Clinical Service Request object.
products:
  - Health
release: "264"
---
# Set Up Predictive Scoring for Referral Management

Prioritize incoming clinical service requests by using a score that Data 360 calculates and writes back to Health Cloud. To support predictive scoring for referral management, install the Health Cloud Scoring data kit, verify data in the referral management data model objects (DMOs), and then configure write-back from Data Cloud to the Clinical Service Request object.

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
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with
            Health Cloud</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

        </tr>
      </tbody>
    </table>

Data Cloud must be provisioned, with at least one active data space.

## How Predictive Scoring Works

By using predictive scoring for referral management, you give your referral coordinators a Referral Score on each clinical service request. The Data 360 Scoring Framework trains a model on your clinical service request (CSR) records, scores each request, and copies the score back to the CSR in Health Cloud.

The score is a number from 0 to 100. A higher score means that the request is more likely to be accepted. The score reflects how long a request has waited and the clinical urgency listed on the request. The model doesn't use ingested clinical data to calculate the score, so the score isn't a clinical quality measure. Use the score to prioritize your referral queue. Don't use it to triage emergencies.

## Data Flow

The score moves through these stages.

1. Health Cloud stores the clinical service request.
2. Data Cloud ingests the request through a data stream, a data lake object (DLO), and then a data model object (DMO).
3. A training batch data transform prepares labeled history, and the model learns from it.
4. A scoring batch data transform prepares open requests and calls the model to predict a score for each one.
5. The scoring batch data transform saves the results in a scoring DMO as a derived score.
6. Copy Field Enrichment copies the score from the scoring DMO to the **Referral Score** field on the clinical service request.

## Components

Referral management predictive scoring setup uses three components.

 
| Component | What it does |
| --- | --- |
| Data kit | Maps CSR objects into the DMOs that the model reads. |
| Scoring template | Installs two batch data transforms and an Einstein Studio AI model. The template also selects the features and sets the training label, which is whether a referral is accepted. |
| Copy Field Enrichment (CFE) | Sends the score from Data Cloud back to the CSR record. |

## Batch Data Transforms

A batch data transform (BDT) is a Data Cloud pipeline that reads from one or more DMOs, derives and reshapes fields, and writes the results to another DMO on a schedule. The scoring template installs two BDTs: one that prepares training data and one that prepares scoring data. Both run on a schedule, so training data and scores stay current as new requests arrive and other requests resolve.

  
|   | Training Data Transform | Scoring Data Transform |
| --- | --- | --- |
| Purpose | Supplies the labeled history that the model learns from. | Prepares open requests for scoring and produces a predicted score for each one. |
| Inputs | Resolved clinical service requests, plus any linked Diagnostic Summary and Patient Health Condition data. | The clinical service requests selected for scoring, plus any linked Diagnostic Summary and Patient Health Condition data. |
| What it calculates | The model features and the training label. | The same features as training. The transform adds no label because the outcomes aren't known yet. |
| Model call | None. | Calls the model in the `PREDICT_CSR_SCORE` step to get a prediction for each request. |
| Output DMO | `ClinicalServiceRequestTrainingData` | `ClinicalServiceRequestScoringData`, which contains the predicted score. |
| Typical filter | Narrower. Includes only resolved requests, which have a known outcome. | Broader. Includes the open requests that you want to prioritize. |

Features include priority, request age, and request type, plus the diagnostic and health condition flags and categories that you turn on when you install the template. The training label is whether the request ended up accepted.

The custom filter parameters that you set when you install the template control which requests each transform reads. See [Install the Predictive Analytics for Clinical Service Requests Template](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_scoring_framework_template.htm&release=264.0.0&type=5 "To train a model and calculate a score for each clinical service request, install the scoring template in the Scoring Framework and set its parameters.").

## The Scoring Model

The template builds the model in Einstein Studio (shown as Model Builder).

- **Type:** Binary classification that uses gradient-boosted decision trees (XGBoost).
- **Output:** A derived score from 0 to 100. A higher score means that the request is more likely to be accepted.
- **Train and Deploy:** A template parameter that is on by default. It trains the model and then activates it automatically.
- **Activation:** Data Cloud can write scores after the model is Active. If the model stays in Activating, the training label usually contains only one value. See [Predictive Scoring for Referral Management Troubleshooting](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_troubleshooting.htm&release=264.0.0&type=5 "To fix a setup problem, find the installation phase that failed, and then apply the matching resolution.").

The scoring DMO field `DerivedScore_prediction__c` holds the score. Copy Field Enrichment copies it to the **Referral Score** field on the matching clinical service request.

## Set Up Predictive Scoring

To start scoring clinical service requests, complete these tasks in order.

1. Review the prerequisites.
2. Deploy the Health Cloud Scoring data kit.
3. Add the Predictive Analytics for Clinical Service Requests template in the Scoring Framework, and choose a value for each parameter.
4. Give the Copy Field Enrichment integration user the permissions it requires to write the score to the CSR.

- **[Prerequisites for Predictive Scoring for Referral Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_prereqs.htm&release=264.0.0&type=5)**  
    Before you set up predictive scoring, confirm that your org has the licenses, data, and permissions that each setup step requires.
- **[Install the Health Cloud Scoring Data Kit](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_data_kit.htm&release=264.0.0&type=5)**  
    To give the scoring model the clinical service request data it reads, deploy the Health Cloud Scoring data kit in Data Cloud.
- **[Install the Predictive Analytics for Clinical Service Requests Template](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_scoring_framework_template.htm&release=264.0.0&type=5)**  
    To train a model and calculate a score for each clinical service request, install the scoring template in the Scoring Framework and set its parameters.
- **[Turn On and Configure Score Writeback](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_configure_writeback.htm&release=264.0.0&type=5)**  
    To show the score on each clinical service request, create a Copy Field Enrichment in Data 360 and give the integration user the Health Cloud permissions it requires.
- **[Verify Your Predictive Scoring Referral Management Setup](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_verify_setup.htm&release=264.0.0&type=5)**  
    To confirm that scores reach your referral coordinators, check each piece of the scoring pipeline in order, and fix any failed check before you continue.
- **[Predictive Scoring for Referral Management Troubleshooting](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_predictive_scoring_troubleshooting.htm&release=264.0.0&type=5)**  
    To fix a setup problem, find the installation phase that failed, and then apply the matching resolution.