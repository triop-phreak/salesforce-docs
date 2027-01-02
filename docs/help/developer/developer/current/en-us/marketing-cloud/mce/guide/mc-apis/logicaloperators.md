---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db0f6f514a795c0723e29a620de348355068c57eec40b648268d8a41b3989f2e
title: LogicalOperators
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/logicaloperators.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/logicaloperators.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7071e60168f8fdc30282bd14c5d8919cd80d7ef8707a86640deee1da06137af
products:
  - Marketing Cloud Engagement
---
# LogicalOperators

An object that specifies operators to join simple or complex filter parts.

| Name  | Data Type   | Description                                                                                                                                                                 |
| ----- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AND` | Enumeration | AND logical operator. When used in a ComplexFilterPart, AND indicates that the LeftCondition and the RightCondition must both evaluate to true for a record to be selected. |
| `OR`  | Enumeration | Specifies to use this value or another specified value in a search.                                                                                                         |
