---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 894a5c4cebfcf2b80d6f0dff3379d113decb948a870accd52784bfcbf79a1b94
title: FieldMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/fieldmap.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/fieldmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a221871bd6372b73c75cd5c0ea9022918e297ce28c84ebd225a2fac80b6d68c
products:
  - Marketing Cloud Engagement
---
# FieldMap

Defines how the imported file columns map to attributes. Different SOAP clients render the `SourceName` and `SourceOrdinal` properties differently.

## Properties

| Name              | Data Type | Description                                  |
| ----------------- | --------- | -------------------------------------------- |
| `DestinationName` | String    | Defines field where imported data resides.   |
| `Item`            | Object    | Identifies an item in a mapped relationship. |
