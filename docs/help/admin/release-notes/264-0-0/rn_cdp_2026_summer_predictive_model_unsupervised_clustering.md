---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91e33889a5dab22c91d8a3d068b0f2f4529e89391801c54b0f2bc1d7f57875dd
title: Group Records Dynamically with Unsupervised Clustering
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_summer_predictive_model_unsupervised_clustering.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_predictive_model_unsupervised_clustering.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bf4d4d9dcbd4baae44aea906917fd806a846f1705c3d06e4cca0aebd61555c3
description: To identify natural groupings and anomalies in your data quickly, cluster records dynamically without training or maintaining a reusable model. Unsupervised clustering uses pre-trained algorithms to group similar records. Use the capability to explore data, combine information from multiple columns into a single variable, or summarize millions of rows into a few meaningful clusters. For example, group related product or category records to preprocess data, and use the resulting cluster labels as variables in downstream forecasting or multi-class models.
products:
  - Cross Cloud
release: "264"
---
# Group Records Dynamically with Unsupervised Clustering

To identify natural groupings and anomalies in your data quickly, cluster records dynamically without training or maintaining a reusable model. Unsupervised clustering uses pre-trained algorithms to group similar records. Use the capability to explore data, combine information from multiple columns into a single variable, or summarize millions of rows into a few meaningful clusters. For example, group related product or category records to preprocess data, and use the resulting cluster labels as variables in downstream forecasting or multi-class models.

**Where:** This change applies to Lightning Experience in Developer, Enterprise, Performance, and Unlimited editions.

**When:** This functionality is available starting in August 2026.

**How:** In Data Cloud, go to the AI Models tab and select **Cluster**. Select a clustering model that best fits your data and requirements.

- K-Means: Divide records into a specified number of distinct clusters.
- HDBSCAN: Discover natural groupings in data with irregular patterns and identify outliers without specifying the number of clusters in advance.

Run a predict job to generate dynamic cluster assignments, such as cluster IDs and labels. Because clustering doesn’t require a separate training step, you can generate results without first creating a reusable model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note For reusable cluster assignments and high-volume scoring across standard objects, use structured clustering, which uses a train-and-infer workflow.