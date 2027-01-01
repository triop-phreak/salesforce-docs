---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e8e380f57072ed8d32b8deebc8ac9695241b311d7b17a195f8e5f291217d59de
title: Monitor Change Risk Prediction Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_use_changeriskcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_use_changeriskcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92f0fee304770875c25f98918c52647395e29b6ac08a22181534e6217b9d4e79
description: Forecast the risk of a change request failing by using machine learning to generate a score from 0 through 100. Use these data-driven scores to replace subjective assessments with a consistent process that improves IT stability.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Monitor Change Risk Prediction Card

Forecast the risk of a change request failing by using machine learning to generate a score from 0 through 100. Use these data-driven scores to replace subjective assessments with a consistent process that improves IT stability.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Einstein for IT Services add-on, and AI Accelerator for IT Services add-on.</td></tr></tbody></table>

1. From the App Launcher, find and select **Change Requests**.
2. From the Change Requests page, open a record.
3. In a change request record, navigate to the Change Risk Score card in the side panel.
    
    The Change Risk Score card displays the probability that a change request will fail.
4. Review the predicted score to determine the risk level. For example, a score of 33.35 indicates a moderate risk of change request failure.
5. In the Top Predictors list, identify the factors influencing the score. Common predictors include:
    
    - Subject and Description: Keywords like password or rejecting that correlate with historical patterns.
    - Priority and Urgency: The impact of related incidents or current urgency levels on the final score.
    - Historical Trends: Factors such as the percentage of past incidents breached by the current owner.
6. Use the feedback icons to help refine the machine learning model:
    
    - Select the **Thumbs Up** icon if the prediction is accurate.
    - Select the **Thumbs Down** icon if the prediction is incorrect.

**Example:**

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

Sarah, a Change Manager at Cumulus Bank, oversees critical updates to banking applications. When a database schema migration for real-time transactions is scheduled, a change request is created with these details.

- Change Request Number: CHG-4055
- Subject: Database Schema Migration for Real-Time Transactions
- Category: Database

Sarah opens the record and sees the Change Risk Score card with a score of 72.45. This score indicates a high probability of failure for the planned migration.

Sarah reviews the risk factors identified by machine learning. Predictive AI identifies that the Subject and Description fields contain keywords such as Migration and Schema, which historically correlate with higher failure rates. Additionally, the historical trends predictor shows that an emergency change has higher likelihood of a failed change.

To maintain IT stability, Sarah postpones the migration by 24 hours for sandbox testing and assigns an expert reviewer. Using data analysis from the Change Risk Score, Sarah follows a consistent process that prevents a service outage.