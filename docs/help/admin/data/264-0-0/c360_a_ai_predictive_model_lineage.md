---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9922fc4bf8e8808abb4d826dc2157a2e93373abe9fbaf8ef6619d5817541a0e0
title: Model Lineage in AI Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ai_predictive_model_lineage.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive_model_lineage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07b4f9e633ed6a8d9223222f7344e4814f4dfcd6cd1da58f299b953aa2029feb
description: Model lineage provides a traceable history of an AI model's lifecycle, from training data, versioning, deployment, and its use with live data. Data 360 integrates this capability in AI Models (formerly Einstein Studio) and Governance.
products:
  - Data 360
release: "264"
---
# Model Lineage in AI Models

Model lineage provides a traceable history of an AI model's lifecycle, from training data, versioning, deployment, and its use with live data. Data 360 integrates this capability in AI Models (formerly Einstein Studio) and Governance.

In AI Models, you can see a predictive model's downstream visibility on its details page and in the Integrations tab. This view is vital for creating auditable, reproducible, and trustworthy assets because it clearly details the model's usage, dependencies, and integrations. While the model details show some metadata at the top of the page, the integrations are inference channels used by a model through its lifecycle.

![Model details with lineage information at the top of the page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_predictive_model_details.png)

Metadata

Each integration shows the model status (active or inactive), type, last run date, run status, and data model objects (DMOs)**.**

![Model integrations with lineage information.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_ai_predictive_model_integrations.png)

You can view these inference channels in the Integrations tab.

- Batch Data Transforms: Data transforms that use the AI node for inferences.
- Flows: Flows that reference the model by using Data 360 actions.
- Predict jobs: Streaming or batch jobs used for inferences.
- Personalization Maps: Predictions from models used in Salesforce Personalization targeting rules to refine personalization decisions.

Insights from these integrations provide:

**Operational Efficiency**

The list view consolidates this information in one single location and it drastically reduces investigation time.

**Impact Analysis**

Before retraining or deleting a model, you can immediately see which business processes (such as a specific flow or transform) the change impacts.

**Direct Navigation**

The view provides access to each integration for quick edits or troubleshooting.