---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e45dd689c3e33b805cbf44d4f4616c42ee0a387c8477b0f4aa93c13d4ee2177b
title: DataCloudRowCountReadiness
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/DataCloudRowCountReadiness.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/DataCloudRowCountReadiness.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80640c06545f4f677456f3bc4ddc1f4f2ee83cdffd09bf790b5299858cb2fa6a
products:
  - CRM Analytics
---
# DataCloudRowCountReadiness

Use this node to validate that an org has a rows in a specific Data 360 object. You can use the result to check for a minimum numbers of rows or that a specific row, like ID, exists.

**note:** This task performs a SQL query using the Data 360 Query Connect API. The filter specification follows standard SQL rules. A query filter value can be `null` to perform null check. Valid null check specifications are:
```json
{
    "field": "NumberOfEmployees__c",
    "operator": "Equal",
    "value": null
},
{
    "field": "Id__c",
    "operator": "NotEqual"
},
{
    "field": "Id__c",
    "operator": "NotEqual",
    "value": "" //Categorical/Dimensional fields only
},
{
    "field": "Id__c",
    "operator": "NotEqual",
    "value": "null" // Categorical/Dimensional fields only
}
```

## Asset Type Name for Rules

Not supported

## Example Definition in `chain.json`
```json
{
  "name": "perform_readiness_checks",
  "label": "Performs Readiness Checks",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "readiness_check1": {
        "graphNodeType": {
          "name": "DataCloudRowCountReadiness"
        },
        "parameters": {
          "name": "RequiredDataCloudRowCountCheck",
          "object": "${Variables.dataCloudObject}",
          "filters": [],
          "valueOnError": -1
        },
        "sources": [],
        "runAs": "CurrentUser"
      },
      "readiness_check2": {
        "graphNodeType": {
          "name": "DataCloudRowCountReadiness"
        },
        "parameters": {
          "name": "DimensionFieldRowCountCheck",
          "object": "${Variables.dataCloudObject}",
          "filters": [
            {
              "field": "Id__c",
              "operator": "${Variables.comparisonOperator1}",
              "value": "${Variables.dimensionFieldFilterValue}"
            }
          ],
          "condition": "${Readiness.RequiredDataCloudRowCountCheck >= Variables.minRowCount}"
        },
        "sources": ["readiness_check1"],
        "runAs": "CurrentUser"
      },
      "readiness_check3": {
        "graphNodeType": {
          "name": "DataCloudRowCountReadiness"
        },
        "parameters": {
          "name": "NumericFieldRowCountCheck",
          "object": "${Variables.dataCloudObject}",
          "filters": [
            {
              "field": "NumberOfEmployees__c",
              "operator": "${Variables.comparisonOperator2}",
              "value": 100
            }
          ],
          "condition": "${Variables.runNumericFieldRowCountCheck == true}"
        },
        "sources": [],
        "runAs": "CurrentUser"
      },
      "readiness_check4": {
        "graphNodeType": {
          "name": "DataCloudRowCountReadiness"
        },
        "parameters": {
          "name": "MultiFilterRowCountCheck",
          "object": "${Variables.dataCloudObject}",
          "filters": [
            {
              "field": "Id__c",
              "operator": "Equal",
              "value": "001RO000004KkxLYAS"
            },
            {
              "field": "NumberOfEmployees__c",
              "operator": "GreaterThan",
              "value": 100
            }
          ],
          "condition": "${Variables.runMultiFilterRowCountCheck == true}"
        },
        "sources": [],
        "runAs": "CurrentUser"
      }
    }
  }
}
```

## Parameters
| Parameter | Definition |
| --------- | ---------- |
| `name` | (Required) The name of the readiness check. For example, the result of `readiness_check1` is stored as `${Readiness.RequiredDataCloudRowCountCheck}`. |
| `object` | (Required) The Data 360 object API name. The object can be a data model object, a data lake object, a calculated insight, or other. |
| `filters`	| (Optional) A list of filters to further narrow down row count queries. |
| `filters.field`	| (Required) The Data 360 object field API name. |
| `filters.operator`	| (Required) The filter operation. Valid operator values are `LessThan`, `LessThanEqual`,`GreaterThan`, `GreaterThanEqual`, `Equal`, `NotEqual`, `In`, and `NotIn` |
| `filters.value`	| (Required) The string or numeric value to filter by based on the type of specified field. |
| `dataspace` |	(Optional) A string data space name to specify if the queried Data 360 object isn't from the default data space. If not specified, the default data space is used. |
| `condition` | (Optional) An EL expression, evaluated at runtime, that determines whether to run this readiness check task or not. |
| `valueOnError` | (Optional) A default integer value for the row count definition in the event of an error or failure. |

**note:** Set `runAs` to `CurrentUser` so that this node runs with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## App Context Values
| App Context Value | Definition |
| --------- | ---------- |
| `Readiness.RequiredChecks` | A integer value based on the Data 360 query row count result. |


## On Failure

Failure handling depends on whether `valueOnError` is defined:

- If no `valueOnError` is defined, the result is passed through as it is. A failed check returns `FAIL_TERMINAL` and the chain stops.
- If `valueOnError` is present and the task succeeded, the result is passed through as it is.
- If `valueOnError` is present and the task failed for any reason, the task returns `WARN_AND_CONTINUE` and passes along the error message. `valueOnError` is written to the app context so that downstream nodes can continue.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)