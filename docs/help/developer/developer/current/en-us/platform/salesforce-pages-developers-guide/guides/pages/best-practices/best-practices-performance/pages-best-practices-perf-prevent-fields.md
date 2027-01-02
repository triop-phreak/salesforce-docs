---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b8d2eb60f12fdff7b66cc8a5853aa2e0cc6cd75abd0c3cb464cc2d3d365c101
title: Prevent Fields from Dropping Off the Page
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-pages-developers-guide/guides/pages/best-practices/best-practices-performance/pages-best-practices-perf-prevent-fields.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-pages-developers-guide/guide/pages-best-practices-perf-prevent-fields.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2391298c91bd15d6c2ebae71c8a1481c58ee5ccfdc1fe59a251ce3f1f0ad00d9
products:
  - Salesforce Platform
---

# Prevent Fields from Dropping Off the Page

Visualforce pages with many fields, especially those with large text area fields or with master-detail relationships to other entities, can fail to display every field requested. Data can be dropped because of batch limits and limits on the size of data returned. To prevent fields from dropping off the page, reduce the number of fields displayed. Alternatively, create a controller extension that can query child records and display the results in related lists.

**note:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

