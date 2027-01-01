---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5dbf8cb2e4df3b6388ee1bee453380800327bddff4a41f33c9808f586eea60ba
title: Likelihood Score for Referral Marketing Model Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_analytics_likelihood_score_model_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_analytics_likelihood_score_model_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b63f8a9d036044bb99cc581302c186d2fce47c8f2474d9c6ffa222612c89cd38
description: The Predict Customer Likelihood of Referring model predicts the likelihood of referral program members referring to their contacts. The model generates a score between 1 and 100, with 100 indicating the highest probability of referral.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Likelihood Score for Referral Marketing Model Card

The Predict Customer Likelihood of Referring model predicts the likelihood of referral program members referring to their contacts. The model generates a score between 1 and 100, with 100 indicating the highest probability of referral.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Model Details

The Predict Customer Likelihood of Referring model is trained and deployed in the Salesforce Referral Cloud environment. The Get Predicted Likelihood of Referrals recipe generates the referral predictions, which are displayed on the Advocates' Likelihood of Referring dashboard. The dashboard shows the average likelihood of advocates referring, the number of referrals, the unique number of contacts, and the percentage of advocates who are part of a referral program.

- Model Input: Predict Customer Likelihood of Referring analyzes each referral program to derive these inputs. The model doesn’t use demographic data or other data purchased from third-party data providers.
    - ReferredPartyId, MemberStatus, MemberType, and ReferredById contain customer information, including membership status and type.
    - Enrollment Date and Creation date provide insights into when customers enrolled or were created in the system for tracking customer acquisition trends.
    - Id, TransactionAmount, and ActivityDate capture unique identifiers (IDs), transaction amounts, and activity dates to analyze customer behavior and transaction history.
    - TotalAmount and Product2Id provide the total transaction amount and product identifiers for assessing customer value and product performance.

- Person or Organization: Salesforce Referral Cloud
- Model Date and Version
    - October 2023
    - Minor changes can occur throughout the release
    - Major changes can occur and are communicated via release notes

- Model Type: Classification

## Intended Use

The Predict Customer Likelihood of Referring model is intended for referral program managers. Anything other than the primary use case is out of scope and not recommended.

## Metrics

Einstein evaluates model performance metrics to ensure and improve the quality of the model. The model performance metrics include the model fitness score based on the AUC curve, GINI, Log Loss, and the data richness score.

## Training Data

You have a customized version of the model that’s trained on your data alone, unless you’ve opted in to use global model data. Data from another Salesforce customer doesn’t affect the behavior of your data. The initial development of the model is validated with a representative set of pilot customers’ data, but all model training occurs only on your data.

## Ethical Considerations

To avoid bias and other ethical risks, the Predict Customer Likelihood of Referring model doesn’t include demographic data.

You are responsible for interpreting the Einstein insights, and you must be aware of any assumptions that you make when acting on the model’s insights. However, adverse outcomes are possible due to model error.

For example, a marketer opts not to send referral incentives-related information to a loyal customer based on an inaccurate model prediction that the customer is unlikely to make referrals. This decision leads to missed opportunities for the customer and impacts the effectiveness of the referral program.

## Refresh Cadence

The model doesn’t have an established refresh schedule, but you can schedule a score refresh based on your requirements.

## Questions or Comments

Send questions or comments about the model to mce-support@salesforce.com.