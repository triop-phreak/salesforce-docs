---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 525def7d7359d0f81c65e2dbc2d247e09a5de7e0086db23a047d02eb02af2abe
title: DataKitInstalledReadiness
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/DataKitInstalledReadiness.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/DataKitInstalledReadiness.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa59189281ce9724d534d9bbd4d4c41c602e78c002b48f8695d1d090c71be56d
products:
  - CRM Analytics
---
# DataKitInstalledReadiness

Use this node to check whether a Data 360 data kit is installed in a target data space. Resolves to `true` if the kit is installed, `false` otherwise.

## Asset Type Name for Rules

Not supported

## Example Definition in `chain.json`
```json
{
  "name": "perform_data_kit_installed_readiness_check",
  "label": "Readiness check to verify if a data kit is installed ",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "data_kit_installed_check": {
        "graphNodeType": {
          "name": "DataKitInstalledReadiness"
        },
        "parameters": {
          "name": "DataKitInstalledCheck",
          "dataKitDevName": "${Variables.dataKitDevName}",
          "dataSpaceName": "${Variables.dataSpaceName}",
          "valueOnError": true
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
| `name` | (Required) The name of the readiness check. The result is stored in the app context as `${Readiness.DataKitInstalledCheck}`. |
| `dataKitDevName` | (Required) The developer name of the Data 360 data kit to check. |
| `dataSpaceName` | (Required) The name of the data space where the data kit is installed. |
| `condition` | (Optional) An EL expression, evaluated at runtime, that determines whether to run this readiness check or not. |
| `valueOnError` | (Optional) A default boolean value to use if the readiness check encounters a transient error, such as a Data 360 service failure. When omitted, the check resolves to `false` on error. |

**note:** Set `runAs` to `CurrentUser` so that this node runs with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## App Context Values
| App Context Value | Definition |
| --------- | ---------- |
| `Readiness.<name>` | A boolean indicating whether the named data kit is installed in the target data space (`true`) or not (`false`). |


## On Failure

Failure handling depends on whether `valueOnError` is defined:

- If no `valueOnError` is defined, the result is passed through as it is. A failed check returns `FAIL_TERMINAL` and the chain stops.
- If `valueOnError` is present and the task succeeded, the result is passed through as it is.
- If `valueOnError` is present and the task failed for any reason, the task returns `WARN_AND_CONTINUE` and passes along the error message. `valueOnError` is written to the app context so that downstream nodes can continue.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)