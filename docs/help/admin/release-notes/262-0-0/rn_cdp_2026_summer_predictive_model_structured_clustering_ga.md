---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18f7e015980ff7f1f248f048804317e3a1239fbbad802ebe0b5de00376c8f11a
title: Use Clustering to Uncover Hidden Patterns in Structured Data (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_predictive_model_structured_clustering_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_predictive_model_structured_clustering_ga.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfbe7bd33279cc84a498fab7a0cdb9877c413933f654d11b5b6623453494111f
description: Automatically group similar data into meaningful cohorts with clustering models in Data 360. Train the model on structured data and run inferences through a batch data transform or streaming predict job to assign new records to saved clusters. This feature, which is now generally available, includes some changes since the last release.
products:
  - Cross Cloud
release: "262"
---
# Use Clustering to Uncover Hidden Patterns in Structured Data (Generally Available)

Automatically group similar data into meaningful cohorts with clustering models in Data 360. Train the model on structured data and run inferences through a batch data transform or streaming predict job to assign new records to saved clusters. This feature, which is now generally available, includes some changes since the last release.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This functionality is available starting in June 2026.

**Why:** Clustering uncovers patterns that are difficult to detect through manual analysis. Segment audiences, analyze products, prioritize accounts, and continuously classify new records into established clusters without labeled data. Evaluate model quality before activation with advanced training metrics, and build trust through built-in explainability that surfaces the top factors that drive each cluster assignment.

**How:** From the AI Models tab in Data 360, select **Cluster** to create a clustering model. To run inferences from your activated model, open the model’s Integrations tab, and then configure a batch data transform or predict job.

#### See Also

- [Get Deeper Insights with Structured Clustering (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_predictive_model_structured_clustering.htm&release=262.0.0&type=5 "Go beyond basic segmentation with clustering models in Data 360. Automatically group customers, uncover patterns in structured data, and validate results with built-in metrics.")