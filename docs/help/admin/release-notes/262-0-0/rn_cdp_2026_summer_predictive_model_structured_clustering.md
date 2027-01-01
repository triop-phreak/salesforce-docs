---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ea07a2ca112ba23cd8a513c3b9ff5b457a3d69c88b6ebeead3cf9eb7ca7c6f7
title: Get Deeper Insights with Structured Clustering (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_predictive_model_structured_clustering.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_predictive_model_structured_clustering.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2165d8ad44b60dae28f1a59a4d342f3b75c99b3f2312148932bd0a87c8108403
description: Go beyond basic segmentation with clustering models in Data 360. Automatically group customers, uncover patterns in structured data, and validate results with built-in metrics.
products:
  - Cross Cloud
release: "262"
---
# Get Deeper Insights with Structured Clustering (Beta)

Go beyond basic segmentation with clustering models in Data 360. Automatically group customers, uncover patterns in structured data, and validate results with built-in metrics.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Clustering is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Beta Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

**When:** This functionality is available starting in May 2026.

**Why:** Unlike traditional classification models that rely on predefined labels, clustering dynamically identifies emerging trends to drive finer segmentation, smarter pricing, and targeted personalization. Generate user-friendly labels based on custom instructions, such as use case, domain, or industry. Evaluate model quality before activation by using advanced training metrics, and build trust through built-in explainability.

**How:** To use clustering, go to Data 360 Feature Manager and turn on ****Clustering (Beta)**.**

From the AI Models tab in Data 360, select Cluster to create a clustering model. To use the activated model’s outputs, go to the Integrations tab of the model details, and then configure a predict job.

![Clustering Model Chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_262_data_cloud_predictive_models_cluster_chart.png)