---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56b3625bb8c99c716aba06c7338aa3346761705b8baed39fbbd45e862e5ac67c
title: Maintain the Consistency and Resilience of Server-Side Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_throttling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_throttling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 721af148811c906302464e2fb297dbc19a83c098fde20737ee9fb01b202c6066
description: Use throttling to manage the incoming server-side document generation requests. Throttling also prevents degradation of the document generation service due to the high volume of requests during certain hours. You must be on Spring ‘23 Omnistudio Document Generation release.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Maintain the Consistency and Resilience of Server-Side Document Generation

Use throttling to manage the incoming server-side document generation requests. Throttling also prevents degradation of the document generation service due to the high volume of requests during certain hours. You must be on Spring ‘23 Omnistudio Document Generation release.

The default limits for the maximum server-side document generation requests:

- Per hour: 1000/org
- Per day: 24000/org

If the server-side document generation requests exceed the hourly limit or the daily limit, the requests beyond the limit are blocked and the request details are saved in the Document Generation Processes entity.

**Where**: This change applies to Lightning Experience in Enterprise, Unlimited, Professional, and Developer editions.

## See Also

[Metering and Throttling](https://help.salesforce.com/s/articleview?id=ind.doc_gen_metering_and_throttling.htm&type=5)