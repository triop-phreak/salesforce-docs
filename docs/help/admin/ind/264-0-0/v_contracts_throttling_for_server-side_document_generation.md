---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 394edfecc57987b74b9d9879f688344c09ed1145c7a3ae854fc7f590bb710d9a
title: Maintain the Consistency and Resilience of Server-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_throttling_for_server-side_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_throttling_for_server-side_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: add3e15176164e35a40fc8ac36ac03e34d7864d3f73b84b1f8396f911fa34a16
description: Use throttling to manage the incoming server-side document generation requests. Throttling also prevents degradation of the document generation service due to the high volume of requests during certain hours. You must be on Spring ‘23 Document Generation release.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Maintain the Consistency and Resilience of Server-Side Document Generation

Use throttling to manage the incoming server-side document generation requests. Throttling also prevents degradation of the document generation service due to the high volume of requests during certain hours. You must be on Spring ‘23 Document Generation release.

The default limits for the maximum server-side document generation requests:

- Per hour: 1000/org
- Per day: 24000/org

If the server-side document generation requests exceed the hourly limit or the daily limit, the requests beyond the limit are blocked and the request details are saved in the Document Generation Processes entity. For more information, see [Metering and Throttling](https://help.salesforce.com/s/articleView?id=ind.v_contracts_metering_and_throttling.htm&type=5&language=en_US).

**Where**: This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions.