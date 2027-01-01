---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f120f9465ac26603aee42f114dc23e8112746d201c7108f9caffb1b9a32418e7
title: Build Predictive Models with the New Default Runtime
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_predictive_model_new_runtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_predictive_model_new_runtime.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 737164014ab4ad6c67da48111f50d0106c027cb200a45300c24672022728c594
description: Use the new default runtime when building predictive models in Data 360. The new runtime supports new algorithms, such as clustering and forecasting, and is the foundation for long-term model building capabilities.
products:
  - Cross Cloud
release: "262"
---
# Build Predictive Models with the New Default Runtime

Use the new default runtime when building predictive models in Data 360. The new runtime supports new algorithms, such as clustering and forecasting, and is the foundation for long-term model building capabilities.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This change is available starting in May 2026.

**Why:** The new runtime supports new models and algorithms, such as clustering and forecasting, and is the foundation for long-term model-building capabilities. Binary classification and regression models can use both the new and legacy runtimes, but all other models use the new runtime exclusively.

- Orgs that use legacy-based multiclass classification models are affected by behavior changes.
- Migrate a legacy model to the new runtime by cloning the model.
- The legacy runtime is scheduled for retirement in a future release. All new models and new algorithms require the new runtime.

**How:** To use the earlier runtime temporarily, go to Data 360 Feature Manager and turn on **Legacy Model Creation** at the start of the legacy model-building process.

Go to the AI Models tab to build and use your model. Predictive model building in AI Models uses the new runtime, and no action is required.

![AI Models tab shows algorithms and models supported by the new runtime](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_262_data_cloud_predictive_models_new_runtime.png)