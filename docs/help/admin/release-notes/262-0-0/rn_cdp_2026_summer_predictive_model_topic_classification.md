---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78476c76d0d24c88d7b10511dd9c3b10fc319bd3a24af4ddb175098f42e31950
title: Drive Actionable Insights with Topic Classification (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_predictive_model_topic_classification.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_predictive_model_topic_classification.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a8dfb4f9b07ed16d3aedacc44ec3554f7596edc6a2f6f87eb31c58cb191cfd7
description: Extract meaningful insights from unstructured text by using a pre-trained model in Data 360 for zero-shot topic classification. This capability is now generally available and includes some changes since the beta release.
products:
  - Cross Cloud
release: "262"
---
# Drive Actionable Insights with Topic Classification (Generally Available)

Extract meaningful insights from unstructured text by using a pre-trained model in Data 360 for zero-shot topic classification. This capability is now generally available and includes some changes since the beta release.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This functionality is available starting in May 2026.

**Why:** Classify short, intent-rich text, such as sales notes, support cases, and product reviews. Classify text in multiple languages with minimal setup. This task-specific model is a scalable, cost-effective alternative to large language models (LLMs). It offers lower latency and faster time to value.

**How:** From the AI Models tab in Data 360, select Classify to use the default pre-trained classification model. To use the activated model’s outputs , go to the Integrations tab of the model details, and then configure a predict job, flow, or batch data transform. Apply topic classification in reporting and queries.

![AI Models tab showing the Classify option for Topic Classification models](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_262_data_cloud_predictive_models_classify.png)