---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6550bbc22bb4f021496fa56bd93e49cb5c7bca32a548d3559d64fbc0e1400261
title: Salesforce Contracts Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/deployment-guide/deployment-contracts-objects.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-contracts-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 009e7a9b000d2f0e226da041cc22c96455d0816ca58a9f71f02071120ee4fb41
products:
  - Revenue Cloud
---

# Salesforce Contracts Objects

This table provides the deployment sequence, object types, API names, and lookup fields for Salesforce Contracts in Revenue Management.

|Object Use Type|Object Name|Object API|Deployment Sequence|Lookup Fields (Foreign Keys)|
|---------------|-----------|----------|-------------------|----------------------------|
|Metadata|Clause Category Configuration|ClauseCatgConfiguration|1|None|
|Configuration|Document Clause Set|DocumentClauseSet|2|ClauseCatgConfiguration|
|Configuration|Document Clause|DocumentClause|3|DocumentClauseSet, ContentDocument|

