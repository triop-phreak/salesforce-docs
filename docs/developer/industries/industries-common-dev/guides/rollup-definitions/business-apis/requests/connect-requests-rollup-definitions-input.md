---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6559fb2f85ff7c57e7e37a64fa92662d1d22cfec5daa9dc14c148cf34eb73c57
title: Record Rollup Result Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/rollup-definitions/business-apis/requests/connect-requests-rollup-definitions-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-rollup-definitions-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfa3085626ea3240cb4f846d76c0fbc5697450141c614f536c0854947ff57dcc
products:
  - Industry Solutions
---

# Record Rollup Result Input

Input representation to sort and fetch the record rollup results.

## JSON Example



```nolang
{
  "sortBy": "Name",
  "isSortOrderAscending": true
}
```

## Properties

| Name                    | Type    | Description                                                                                           | Required or Optional | Available Version |
| ----------------------- | ------- | ----------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `isSortOrder​Ascending` | Boolean | Indicates whether the sort order is ascending (`true`) or not (`false`). The default value is `true`. | Optional             | 61.0              |
| `sortBy`                | String  | Criteria to sort the record aggregation results. The default value is `CreatedDate`.                  | Optional             | 61.0              |
