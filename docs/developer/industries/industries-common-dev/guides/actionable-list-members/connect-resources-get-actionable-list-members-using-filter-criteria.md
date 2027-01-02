---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87a909b3c9be3da15dce0ec4d0e59b525d36833d878aa1f542c1cdc66bd1a168
title: Actionable List Member Search by Using Filter Criteria Resource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/connect-resources-get-actionable-list-members-using-filter-criteria.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-get-actionable-list-members-using-filter-criteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d21a1d41870635057944e138b7aa7c2a8d16a100d151872c679d57226fdb643f
products:
  - Industry Solutions
---

# Actionable List Member Search by Using Filter Criteria Resource

Get a list of actionable list members by using filter criteria.

## Resource



```nolang
/connect/sales-excellence/actionable-list-members
```

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/sales-excellence/actionable-list-members
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

57.0

## Requires Chatter

No

## HTTP Methods

POST

## Request Body for POST

### JSON Example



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

### Properties

| Name             |     | Type                                            | Description                                                                                                                                                                                                                                                                          |     |     | Required or Optional | Available Version |
| ---------------- | --- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --- | --- | -------------------- | ----------------- |
| `after`          |     | String                                          | Pointer to the last record in the previous pagination request.                                                                                                                                                                                                                       |     |     | Optional             | 57.0              |
| `filters`        |     | [Filter Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-filter.md)[]    | List of WHERE clauses for filtering actionable list members.                                                                                                                                                                                                                         |     |     | Optional             | 57.0              |
| `orderBy`        |     | [OrderBy Input](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-order-by.md)[] | ORDER BY clause for sorting actionable list members.<br>Note: Sorting of polymorphic columns of actionable list members isn’t supported.                                                                                                                                             |     |     | Optional             | 57.0              |
| `requireHeaders` |     | Boolean                                         | Indicates whether the metadata of the Actionable List Member fields must be provided (`true`) or not (`false`). The default value is `true`.                                                                                                                                         |     |     | Optional             | 57.0              |
| `scope`          |     | String                                          | Specifies the scope of the API request:<ul><li>`Assignee`—API fetches the actionable list members assigned to the logged in user.</li><li>`All`—API fetches all the actionable list members shared with or belonging to the logged in user.</li></ul><br>The default value is `All`. |     |     | Optional             | 57.0              |
| `searchTerm`     |     | String                                          | Reference record name for filtering actionable list member records.                                                                                                                                                                                                                  |     |     | Optional             | 57.0              |

## Response Body for POST

[Search Actionable List Members](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-search-actionable-list-members.md)
