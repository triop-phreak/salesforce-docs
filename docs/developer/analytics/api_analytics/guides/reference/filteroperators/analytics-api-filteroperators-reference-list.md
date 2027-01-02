---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a583284fcf60e45b0838b7332e991e69294193d5a01b33484e0f0f4f1456ac2e
title: Filter Operator List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/api_analytics/guides/reference/filteroperators/analytics-api-filteroperators-reference-list.md
canonical_url: https://developer.salesforce.com/docs/analytics/salesforce-analytics-rest-api/guide/analytics-api-filteroperators-reference-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4491b6290400a4d44e6d5f5bd4cad1bd44e58eb2463e9af1a1a9f5287a04a478
products:
  - CRM Analytics
---

# Filter Operator List

Return a list of filter operators.

## Syntax

**URI:** `/services/data/vXX.X/analytics/filteroperators`

**Formats:** JSON

**HTTP methods**

|Method|Description|
|------|-----------|
|`GET`|Returns a list of filter operators.|

**Parameters**

|Parameter|Description|
|---------|-----------|
|`forDashboards`|Optional. When `forDashboards` equals `true`, returns filter operators for dashboard filters. Otherwise, the GET response always returns filter operators for report filters.|

## GET Response Body

Returns an array of field data types. Each object contains the following fields:

|Property|Type|Description|
|--------|----|-----------|
|`label`|String|The end user-facing name of the operator.|
|`name`|String|The API name of the operator.|

## Example GET Reponse Body

```nolang
{
  "date" : [ {
    "label" : "equals",
    "name" : "equals"
  }, {
    "label" : "not equal to",
    "name" : "notEqual"
  }, {
    "label" : "less than",
    "name" : "lessThan"
  }, {
    "label" : "greater than",
    "name" : "greaterThan"
  }, {
    "label" : "less or equal",
    "name" : "lessOrEqual"
  }, {
    "label" : "greater or equal",
    "name" : "greaterOrEqual"
  } ],
  "string" : [ {
    "label" : "equals",
    "name" : "equals"
  }, {
    "label" : "not equal to",
    "name" : "notEqual"
  }, {
    "label" : "less than",
    "name" : "lessThan"
  }, {
    "label" : "greater than",
    "name" : "greaterThan"
  }, {
    "label" : "less or equal",
    "name" : "lessOrEqual"
  }, {
    "label" : "greater or equal",
    "name" : "greaterOrEqual"
  }, {
    "label" : "contains",
    "name" : "contains"
  }, {
    "label" : "does not contain",
    "name" : "notContain"
  }, {
    "label" : "starts with",
    "name" : "startsWith"
  } ],
  "double" : [ {
    "label" : "equals",
    "name" : "equals"
  }, {
    "label" : "not equal to",
    "name" : "notEqual"
  }, {
    "label" : "less than",
    "name" : "lessThan"
  }, {
    "label" : "greater than",
    "name" : "greaterThan"
  }, {
    "label" : "less or equal",
    "name" : "lessOrEqual"
  }, {
    "label" : "greater or equal",
    "name" : "greaterOrEqual"
  } ],
  "picklist" : [ {
    "label" : "equals",
    "name" : "equals"
  }, {
    "label" : "not equal to",
    "name" : "notEqual"
  }, {
    "label" : "less than",
    "name" : "lessThan"
  }, {
    "label" : "greater than",
    "name" : "greaterThan"
  }, {
    "label" : "less or equal",
    "name" : "lessOrEqual"
  }, {
    "label" : "greater or equal",
    "name" : "greaterOrEqual"
  }, {
    "label" : "contains",
    "name" : "contains"
  }, {
    "label" : "does not contain",
    "name" : "notContain"
  }, {
    "label" : "starts with",
    "name" : "startsWith"
  } ],
  "textarea" : [ {
    "label" : "equals",
    "name" : "equals"
  }, {
    "label" : "not equal to",
    "name" : "notEqual"
  }, {
    "label" : "less than",
    "name" : "lessThan"
  }, {
    "label" : "greater than",
    "name" : "greaterThan"
  }, {
    "label" : "less or equal",
    "name" : "lessOrEqual"
  }, {
    "label" : "greater or equal",
    "name" : "greaterOrEqual"
  }, {
    "label" : "contains",
    "name" : "contains"
  }, {
    "label" : "does not contain",
    "name" : "notContain"
  }, {
    "label" : "starts with",
    "name" : "startsWith"
  } ],
  "percent" : [ {
    "label" : "equals",
    "name" : "equals"
  }, {
    "label" : "not equal to",
    "name" : "notEqual"
  }, {
    "label" : "less than",
    "name" : "lessThan"
  }, {
    "label" : "greater than",
    "name" : "greaterThan"
  }, {
    "label" : "less or equal",
    "name" : "lessOrEqual"
  }, {
    "label" : "greater or equal",
    "name" : "greaterOrEqual"
  } ],
  "url" : [ {
    "label" : "equals",
    "name" : "equals"
  }, {
    "label" : "not equal to",
    "name" : "notEqual"
  }, {
    "label" : "less than",
    "name" : "lessThan"
  }, {
    "label" : "greater than",
    "name" : "greaterThan"
  }, {
    "label" : "less or equal",
    "name" : "lessOrEqual"
  }, {
    "label" : "greater or equal",
    "name" : "greaterOrEqual"
  }, {
    "label" : "contains",
    "name" : "contains"
  }, {
    "label" : "does not contain",
    "name" : "notContain"
  }, {
    "label" : "starts with",
    "name" : "startsWith"
  } ],
  "int" : [ {
    "label" : "equals",
    "name" : "equals"
  }, {
    "label" : "not equal to",
    "name" : "notEqual"
  }, {
    "label" : "less than",
    "name" : "lessThan"
  }, {
    "label" : "greater than",
    "name" : "greaterThan"
  }, {
    "label" : "less or equal",
    "name" : "lessOrEqual"
  }, {
    "label" : "greater or equal",
    "name" : "greaterOrEqual"
  } ],
  "reference" : [ {
    "label" : "equals",
    "name" : "equals"
  }, {
    "label" : "not equal to",
    "name" : "notEqual"
  } ],
  "datetime" : [ {
    "label" : "equals",
    "name" : "equals"
  }, {
    "label" : "not equal to",
    "name" : "notEqual"
  }, {
    "label" : "less than",
    "name" : "lessThan"
  }, {
    "label" : "greater than",
    "name" : "greaterThan"
  }, {
    "label" : "less or equal",
    "name" : "lessOrEqual"
  }, {
    "label" : "greater or equal",
    "name" : "greaterOrEqual"
  } ],
  "boolean" : [ {
    "label" : "equals",
    "name" : "equals"
  }, {
    "label" : "not equal to",
    "name" : "notEqual"
  } ],
  "phone" : [ {
    "label" : "equals",
    "name" : "equals"
  }, {
    "label" : "not equal to",
    "name" : "notEqual"
  }, {
    "label" : "less than",
    "name" : "lessThan"
  }, {
    "label" : "greater than",
    "name" : "greaterThan"
  }, {
    "label" : "less or equal",
    "name" : "lessOrEqual"
  }, {
    "label" : "greater or equal",
    "name" : "greaterOrEqual"
  }, {
    "label" : "contains",
    "name" : "contains"
  }, {
    "label" : "does not contain",
    "name" : "notContain"
  }, {
    "label" : "starts with",
    "name" : "startsWith"
  } ],
  "currency" : [ {
    "label" : "equals",
    "name" : "equals"
  }, {
    "label" : "not equal to",
    "name" : "notEqual"
  }, {
    "label" : "less than",
    "name" : "lessThan"
  }, {
    "label" : "greater than",
    "name" : "greaterThan"
  }, {
    "label" : "less or equal",
    "name" : "lessOrEqual"
  }, {
    "label" : "greater or equal",
    "name" : "greaterOrEqual"
  } ],
  "id" : [ {
    "label" : "equals",
    "name" : "equals"
  }, {
    "label" : "not equal to",
    "name" : "notEqual"
  }, {
    "label" : "starts with",
    "name" : "startsWith"
  } ],
  "email" : [ {
    "label" : "equals",
    "name" : "equals"
  }, {
    "label" : "not equal to",
    "name" : "notEqual"
  }, {
    "label" : "less than",
    "name" : "lessThan"
  }, {
    "label" : "greater than",
    "name" : "greaterThan"
  }, {
    "label" : "less or equal",
    "name" : "lessOrEqual"
  }, {
    "label" : "greater or equal",
    "name" : "greaterOrEqual"
  }, {
    "label" : "contains",
    "name" : "contains"
  }, {
    "label" : "does not contain",
    "name" : "notContain"
  }, {
    "label" : "starts with",
    "name" : "startsWith"
  } ],
  "multipicklist" : [ {
    "label" : "equals",
    "name" : "equals"
  }, {
    "label" : "not equal to",
    "name" : "notEqual"
  }, {
    "label" : "includes",
    "name" : "includes"
  }, {
    "label" : "excludes",
    "name" : "excludes"
  } ]
}
```

