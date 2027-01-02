---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69a8ee6fa5464b593282e07867e962734d365c8c346414c2033b50ece083e9c5
title: WITH METADATA
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-soql-sosl/guides/soql-sosl/sforce-api-calls-sosl-with-metadata.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-sosl-with-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55050956233d2218a73fd777b84b3b758096c1e584b777b64e315a29bf271047
products:
  - Salesforce Platform
---

# WITH METADATA

Specifies if metadata is returned in the response. Optional clause.

No metadata is returned by default. To include metadata in the response, use the `LABELS` value, which returns the display label for the fields returned in search results. For example:

```nolang
FIND {Acme} RETURNING Account(Id, Name) WITH METADATA='LABELS'
```
