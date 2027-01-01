---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6e6c73d4abb19ca2ec0f5e8c4409bde2f610b3f460244ab66a4d82c578a1d76
title: Monitor SLA Breach Prediction Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_use_slabreachcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_use_slabreachcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5488db0b4c1a9818acdd5ca3c7bf31c9083eaa191d72f2d8a2b4c530dfcc6d0a
description: Forecast SLA breach probabilities by using machine learning and real-time data analysis. Use the resulting scores, ranging from 0 through 100, to prioritize urgent tasks, manage critical issues, and improve service reliability.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Monitor SLA Breach Prediction Card

Forecast SLA breach probabilities by using machine learning and real-time data analysis. Use the resulting scores, ranging from 0 through 100, to prioritize urgent tasks, manage critical issues, and improve service reliability.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Einstein for IT Services add-on, and AI Accelerator for IT Services add-on.</td></tr></tbody></table>

1. From the App Launcher, find and select **Incidents**.
2. From the Incidents page, open a record.
3. In an incident record, navigate to the SLA Breach Score card in the side panel.
4. Review the predicted score to determine the probability of an SLA breach. For example, a score of 0.08 indicates a very low risk.
5. In the Top Predictors list, identify the factors influencing the score. Common predictors include:
    
    - Subject and Description: Keywords that historically correlate with breaches.
    - Impact: The correlation between the assigned impact level and the prediction.
    - Owner History: The percentage of past records breached by the current owner.
6. Use the feedback icons to help refine the machine learning model:
    
    - Select the **Thumbs Up** icon if the prediction is accurate.
    - Select the **Thumbs Down** icon if the prediction is incorrect.

**Example:**

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

Smith, an Incident Manager at Cumulus Bank, manages critical service disruptions. When a spike in database query timeouts affects trading portals, an incident record is created with these details.

- Incident Number: INC-4491
- Subject: Production Database Latency - AP-South Region
- Category: Software/Database

Smith opens the record and sees the SLA Breach Score card with a score of 82. This score indicates a high probability that the resolution time will exceed the 4-hour service level agreement to resolve the incident.

Smith reviews the top predictors list, powered by machine learning, to identify risk factors. Predictive AI identifies that the Subject and Description fields contain keywords such as production database and latency, which historically result in complex resolutions. Additionally, the owner history predictor shows that the generalist queue has a high breach rate for high-impact database issues.

To maintain service reliability, Smith escalates the incident to the Cloud Infrastructure team. Using real-time data analysis from the SLA Breach Score, Smith ensures experts prioritize the issue before the deadline. The team resolves the latency and maintains the bank's service commitments.