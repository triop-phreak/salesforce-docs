---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bbd64be962aaea5bdcff827e146bd388d3b8a728133f4d9eecc3d84d3efcad3
title: Actionable List Member
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-actionable-list-member.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-actionable-list-member.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 809557c0d99d070e79f223efc2f8738a07b33aa04b7d494b16b8714e92910fc6
products:
  - Consumer Goods
---
# Actionable List Member

This object contains only new fields. No fields carry over from the Base Data Model.

## New fields

|Field|Usage|Required for Functionality|Base Data Model Object|Base Data Model Field|
|---|---|---|---|---|
|`ActionableListId`|References the list that a customer belongs to. Finds which customers a job definition applies to.|Yes|Retail Store Group Assignment|`RetailLocationGroupId`|
|`ReferenceRecordId`|References the customer in the list. The system compares it with the visited customer, so that a job or product list applies only to listed customers.|Yes|Retail Store Group Assignment|`RetailStoreId`|
