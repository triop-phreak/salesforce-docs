---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 966c23b61f70f8ffdc4405efde1513f4737ac7b198f211c48003bd8307dcf9ce
title: Monitor Predictive Model Drift (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_predictive_model_monitor_drift.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_predictive_model_monitor_drift.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee5b365b12a7e8248c61fab794494742a54017047c71865dcb35a3f3b792a6b5
description: Use predictive model drift monitoring (beta) in Data 360 to track deviations in live inferences compared to training data. You can detect shifts, understand contributing variables, and retrain a model before accuracy drops.
products:
  - Cross Cloud
release: "262"
---
# Monitor Predictive Model Drift (Beta)

Use predictive model drift monitoring (beta) in Data 360 to track deviations in live inferences compared to training data. You can detect shifts, understand contributing variables, and retrain a model before accuracy drops.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Drift Monitoring is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Beta Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**When:** This functionality is available starting in May 2026.

**Why:** Monitor predictive model performance before it impacts outcomes. Because true accuracy requires actual results, use model drift as a proxy metric and early indicator to detect potential degradation and take corrective action.

- Monitor how the distribution and values of live inferences change over time compared to training benchmarks.
- Track the distribution of generated predictions to identify sudden shifts.
- View visualizations of high-level drift stats, trend charts, and feature-specific breakdowns.
- Take immediate corrective action by triggering manual or automated model retraining.

**How:** To track drift, from the Data 360 Feature Manager, turn on ****Predictive Model Drift Monitoring (Beta)**.**

Go to the AI Models tab, and select **Predict**. To view drift activity for an activated binary or regression model, select the model and turn on the drift setting. This setting provides an audit trail and saves specific model metrics before Data 360 retrains it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Only models created with the new runtime support drift monitoring.

![Model Activity tab showing drift charts and metrics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_262_data_cloud_predictive_models_drift.png)