---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eeb1f6b0d73f072a24344ed381bb1f101a0cb5f7b3e560643b332c0a172fec60
title: Search Actionable List Member Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/connect-requests-search-actionable-list-member-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-search-actionable-list-member-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2d81349fa50dd4ede6d2bd79afb0c78a028da62d3de703c5325f75ff9e23739
products:
  - Industry Solutions
---

# Search Actionable List Member Input

Input representation for searching for actionable list members.

## JSON Example



```nolang
{
   "searchTerm" : "Julia Green",
   "orderBy" : {
       "orderByList" : [
          {
             "fieldName" : "Name",
             "operator" : "ASC",
             "nulls" : "First"
          }
       ]
   },
   "filters" : {
       "filterList" : [
          {
             "fieldName" : "Name",
             "operator" : "Like",
             "value" : "AL"
          }
       ]
   },
   "scope":"ASSIGNEE",
   "requireHeaders" : true,
   "after": "djE6OQ=="
}

```

## Properties

| Name             |     | Type                                            | Description                                                                                                                                                                                                                                                                          |     |     | Required or Optional | Available Version |
| ---------------- | --- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --- | --- | -------------------- | ----------------- |
| `after`          |     | String                                          | Pointer to the last record in the previous pagination request.                                                                                                                                                                                                                       |     |     | Optional             | 57.0              |
| `filters`        |     | [Filter Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-filter.md)[]    | List of WHERE clauses for filtering actionable list members.                                                                                                                                                                                                                         |     |     | Optional             | 57.0              |
| `orderBy`        |     | [OrderBy Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-order-by.md)[] | ORDER BY clause for sorting actionable list members.<br>Note: Sorting of polymorphic columns of actionable list members isn’t supported.                                                                                                                                             |     |     | Optional             | 57.0              |
| `requireHeaders` |     | Boolean                                         | Indicates whether the metadata of the Actionable List Member fields must be provided (`true`) or not (`false`). The default value is `true`.                                                                                                                                         |     |     | Optional             | 57.0              |
| `scope`          |     | String                                          | Specifies the scope of the API request:<ul><li>`Assignee`—API fetches the actionable list members assigned to the logged in user.</li><li>`All`—API fetches all the actionable list members shared with or belonging to the logged in user.</li></ul><br>The default value is `All`. |     |     | Optional             | 57.0              |
| `searchTerm`     |     | String                                          | Reference record name for filtering actionable list member records.                                                                                                                                                                                                                  |     |     | Optional             | 57.0              |
