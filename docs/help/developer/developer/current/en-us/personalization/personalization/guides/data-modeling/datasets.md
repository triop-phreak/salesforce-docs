---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1917fe57dfc429a506577459b9971a476e648274a63a4fc10e74c23e39dad64d
title: Datasets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/data-modeling/datasets.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/datasets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c55e6db9d521f1d2590c1c27b5ad0dfdaac71f57d03faa8d8a24fb5d776d39c1
products:
  - Salesforce Personalization
---
# Datasets

Datasets represent an instance of Marketing Cloud Personalization for use in personalization. User profiles, campaign configurations, and other features of Personalization are all scoped to a dataset. This scoping strategy enables you to use different datasets on different sites, geographies, or deployment environments. For example, while splitting datasets between your QA and production environments is common, it is also helpful to maintain separate datasets for your French and German sites.

Datasets are placed within Identity Groups to coordinate user identities between environments, ensuring that you're not emailing the same user from the French and German environments while still letting each dataset coordinate that user's personalization.
