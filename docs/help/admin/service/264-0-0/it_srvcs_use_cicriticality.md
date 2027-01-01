---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c93e9e8a484f9459305cdd89dfa6150482be2c09af3e3255f9d9b6b9610d5be3
title: Monitor Configuration Item Criticality Prediction Card
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_use_cicriticality.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_use_cicriticality.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1143aa61f0b33ec5edc81b9c91b881896f07856e5f9e268175ea5084ba671eb1
description: Forecast configuration item (CI) business criticality by using machine learning, CMDB dependency, and incident data analysis. Use the resulting scores, ranging from 0 through 100, to prioritize incidents, improve change risk decisions, and focus resources on the most business-critical assets.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Monitor Configuration Item Criticality Prediction Card

Forecast configuration item (CI) business criticality by using machine learning, CMDB dependency, and incident data analysis. Use the resulting scores, ranging from 0 through 100, to prioritize incidents, improve change risk decisions, and focus resources on the most business-critical assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Einstein for IT Services add-on, and AI Accelerator for IT Services add-on.</td></tr></tbody></table>

1. From the App Launcher, find and select **Incidents** or **Change Requests** or **CMDB and Service Graph**.
2. Open an incident, a change request, or a configuration item record.
3. On an incident or change request or configuration item record page, go to the Configuration Item Criticality Score card in the side panel.
4. Review the predicted score to determine the probability of a configuration item failure. For example, a score of 0.08 indicates a low risk.
5. In the Top Predictors list, identify the factors influencing the score.
6. Use the feedback icons to help refine the machine learning model:
    
    - Select the **Thumbs Up** icon if the prediction is accurate.
    - Select the **Thumbs Down** icon if the prediction is incorrect.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

Maria, an Incident Manager at Cumulus Bank, manages high-impact service events across customer-facing systems. During a trading slowdown, an incident is created for a core database service CI with these details.

- Incident Number: INC-5824
- Subject: Trading Platform Performance Degradation - Core DB Cluster
- Category: Infrastructure/Database
- Configuration Item: PROD-DB-CLUSTER-03

Maria opens the incident and sees a CI Business Criticality Score of 94. The score indicates that this CI has a high business impact based on dependency topology, incident history, and major incident associations.

Maria reviews the model signals and confirms why the score is high. Predictive AI shows that this CI supports multiple revenue-critical applications, has frequent linkages to upstream and downstream services, and involved in past major incidents with long resolution times.

To reduce business risk, Maria prioritizes this incident ahead of other open tickets and assigns it directly to the specialized database reliability team. Maria also flags related records for closer monitoring because a failure in this CI can affect multiple business services.