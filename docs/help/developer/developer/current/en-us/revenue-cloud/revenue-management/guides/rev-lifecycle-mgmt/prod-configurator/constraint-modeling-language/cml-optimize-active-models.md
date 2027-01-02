---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bfd7b6212a6a0788a2d6718c5fd838ad9abae2804f1ede9a8bb4babf2ed8d9ce
title: "Active Models: Limit the Number of Active Models"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-optimize-active-models.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-active-models.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c252629825ed849fe962616ba3a41d8cbee1f3bc013723e06a722e4ffbd731c
products:
  - Revenue Cloud
---

# Active Models: Limit the Number of Active Models

Every active constraint model adds load. Activating a model while other models are active takes longer than activating it alone.

- Deactivate unused, test, and duplicate models.
- Optimize the largest models first. One model can be larger than all the others combined.
- Keep each product line in its own model, with its own family type. Don't merge unrelated product lines only to share relations.
