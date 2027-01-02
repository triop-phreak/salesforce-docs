---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1794ddef4d79d4e21b329da499bf23dd5414d6bdcd535d6129455d35b7ffe53e
title: Unified Object Search Result Summary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/criteria-based-search-filter/business-apis/responses/connect-responses-unified-object-search-result-summary.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-unified-object-search-result-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7a4d21dc06b2c0d02e5fae151becbcabfbf100494b5d6541145df3cacfbdca1
products:
  - Industry Solutions
---

# Unified Object Search Result Summary

Output representation of the unified object search result.

| Property Name                    | Type                  | Description                                                                        | Filter Group and Version | Available Version |
| -------------------------------- | --------------------- | ---------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `aggregateRecordCount`           | Map\<String, Integer> | Search summary map group that needs to be counted.                                 | Small, 58.0              | 58.0              |
| `aggregateRecordCountByCriteria` | Map\<String, Integer> | Search summary map grouped by criteria that needs to be counted.                   | Small, 60.0              | 60.0              |
| `isMoreGroupsPresent`            | Boolean               | Indicates whether there are more search groups present (`true`) or not (`false`).  | Small, 58.0              | 58.0              |
| `isMoreRecordsPresent`           | Boolean               | Indicates whether there are more search records present (`true`) or not (`false`). | Small, 58.0              | 58.0              |
