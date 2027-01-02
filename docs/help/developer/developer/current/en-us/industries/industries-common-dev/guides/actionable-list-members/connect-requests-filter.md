---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36d996947445b3a78045c66af0161a2fa382de159e9897fb53528b887aefb1d9
title: Filter Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/connect-requests-filter.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c8d71b31103bf90b513665634c42f3ce0d769910f6608f2866e592499c3b290
products:
  - Industry Solutions
---

# Filter Input

Input representation for a filter query to fetch actionable list members.

## JSON Example



```nolang
{
   "filters" : {
       "filterList" : [
          {
             "fieldName" : "Name",
             "operator" : "Like",
             "value" : "AL"
          }
       ]
   }
}

```

## Properties

| Name        | Type   | Description                                                                                                                                   | Required or Optional | Available Version |
| ----------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `fieldName` | String | Name of the field used for filtering actionable list members. Specify the field name in relation to its parent, such as `Actionablelist.Name` | Required             | 57.0              |
| `operator`  | String | Operator used for filtering: <ul><li>`Equals`</li><li>`Like`</li><li>`NotEquals`</li></ul>                                                    | Required             | 57.0              |
| `value`     | String | Value for filtering actionable list members                                                                                                   | Required             | 57.0              |
