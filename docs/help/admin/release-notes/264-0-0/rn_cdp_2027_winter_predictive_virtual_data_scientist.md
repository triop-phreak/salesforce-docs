---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54069c76874d0502870aca2be4c836ec99745b500fc724448abd5b9ae2630136
title: Get Data-Driven Answers with Virtual Data Scientist (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_predictive_virtual_data_scientist.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_predictive_virtual_data_scientist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0d7dec2d069bde1e04e85f0ddd065c633dae277a2a8ed152f497f97dab665a2
description: Ask questions about your business data in Data 360 and get plain-language answers without analyzing charts or moving your data to external tools. Use Virtual Data Scientist to forecast outcomes, understand trends, and identify key drivers.
products:
  - Cross Cloud
release: "264"
---
# Get Data-Driven Answers with Virtual Data Scientist (Beta)

Ask questions about your business data in Data 360 and get plain-language answers without analyzing charts or moving your data to external tools. Use Virtual Data Scientist to forecast outcomes, understand trends, and identify key drivers.

**Where:** This change applies to Lightning Experience in Developer, Enterprise, Performance, and Unlimited editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Virtual Data Scientist is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

**When:** This feature is available starting in November 2026.

**Why:** Turn your data into actionable insights without writing SQL or Python, switching to another analytics tool, or waiting for a data science team. Get explanations grounded in your data instead of raw model outputs. Use the insights to understand trends, prioritize accounts and opportunities, and investigate business outcomes.

**How:** In Setup, enable Agentforce. In Data Cloud Feature Manager, turn on Virtual Data Scientist. From Agentforce or Agentforce Coworker, ask business questions in plain language such as, requesting a revenue forecast, identifying accounts at risk of churn, or investigating unusual activity in a metric. The agent chooses the right capability and answers using your data.

Virtual Data Scientist provides these capabilities:

- **Forecasting:** Project future business metrics, such as revenue, pipeline, demand, or headcount, and see the key drivers. Specify assumptions, such as a price change, to see how the forecast changes.
- **Descriptive insights:** Summarize data, highlight patterns, trends, and notable changes, and call out anomalies.
- **Predictive modeling:** Score records for an outcome you want to predict, such as churn. To use this capability, also enable the agent on the Settings page in the AI Models tab.
- **Predictive inference:** Estimate likely outcomes for records such as accounts, opportunities, leads, and customers, and prioritize them by predicted outcome.

#### See Also

- [_Salesforce Help_: Enable Agentforce](https://help.salesforce.com/s/articleView?id=ind.enable_agentforce.htm&language=en_US)
- [_Salesforce Developers_: Turn on Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-turn-on-infrastructure.html#turn-on-agentforce-coworker)