---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c10bc5e95f5bedf5014022a941e9d889147c1683a1d894d5c98da214c458b032
title: Best Practices for Active Merchandising
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_best_practices_for_active_merchandising.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_best_practices_for_active_merchandising.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 164135471f27812f4b0089b44ae32ec9d712ec709dfa4dada33fb9ede76707e4
description: Consider the following best practices when implementing active merchandising in B2C Commerce.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Best Practices for Active Merchandising

Consider the following best practices when implementing active merchandising in B2C Commerce.

- Only use active data attributes for their intended use.
- Because inappropriate tagging, to collect different information than specified can violate privacy agreements, be careful when tagging multiple attributes.
- Don't over-tag pages to try to collect additional information because it can negatively affect performance.
- Supply data for all attributes if you use the feature. B2C Commerce uses some attributes to calculate other attributes, so failing to supply values for them can cause irregular sorting.