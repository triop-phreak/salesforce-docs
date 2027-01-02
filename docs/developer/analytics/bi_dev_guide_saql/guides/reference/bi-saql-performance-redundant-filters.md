---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7030a8f07a13c67657fa213c2f1814fcd31ad67a79c73f17e81333c6d2a4018
title: Check for Redundant Filters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_saql/guides/reference/bi-saql-performance-redundant-filters.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-performance-redundant-filters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d4c614ac88e660f92177649e3e1c7884b9fb2f2cfa34ccba4368c501a6296f4
products:
  - CRM Analytics
---

# Check for Redundant Filters

Binding and faceting in your dashboard design can generate redundant filters. Check the SAQL queries that your dashboard produces to remove unnecessary filters. Consider how a filter in your dashboard UI interacts with one in your query and vice versa.
