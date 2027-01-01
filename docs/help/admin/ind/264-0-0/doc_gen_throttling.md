---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca10c3e9a10db952a79c1f695ce1be8f19afdfefcf48fb659741e44a12945ad3
title: Maintain the Consistency and Resilience of Server-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_throttling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_throttling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e83c6bcaa7b0216252ac020597957980fbf1ec03a7e49e78dc1021516bdc9d41
description: Use throttling to manage the incoming server-side document generation requests. Throttling also prevents degradation of the document generation service due to the high volume of requests during certain hours. You must be on Spring ‘23 Omnistudio Document Generation release.
products:
  - Omnistudio Document Generation
release: "264"
---
# Maintain the Consistency and Resilience of Server-Side Document Generation

Use throttling to manage the incoming server-side document generation requests. Throttling also prevents degradation of the document generation service due to the high volume of requests during certain hours. You must be on Spring ‘23 Omnistudio Document Generation release.

The default limits for the maximum server-side document generation requests:

- Per hour: 1000/org
- Per day: 24000/org

If the server-side document generation requests exceed the hourly limit or the daily limit, the requests beyond the limit are blocked and the request details are saved in the Document Generation Processes entity. For more information, see [Metering and Throttling](https://help.salesforce.com/s/articleView?id=ind.doc_gen_metering_and_throttling.htm&language=en_US&type=5).

**Where**: This change applies to Lightning Experience in Enterprise, Unlimited, Professional, and Developer editions.