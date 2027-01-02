---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c914bca4194c79f20189d52e8d14ff0753259d9bacd9415ea536bf1a521915a
title: AppCountReadiness
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/AppCountReadiness.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/AppCountReadiness.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 83b4ce0a4fd65edd24bb373fcd7ed18482b89f084caa817e3498361f55ad78aa
products:
  - CRM Analytics
---
# AppCountReadiness

Use this node to count the number of apps created by a template in an org. Both `templateSourceId` and `dataspace` are optional. If `templateSourceId` isn't provided, the current template is used. If `dataspace` is provided, the search is narrowed to apps within the given data space. Returns a count of apps found.

## Asset Type Name for Rules

Not supported

## Example Definition in `chain.json`
```json
{
  "name": "count_apps",
  "label": "Counts apps from template",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "readiness_check1": {
        "graphNodeType": {
          "name": "AppCountReadiness"
        },
        "parameters": {
          "name": "AppCountReadiness1",
          "valueOnError": -1,
          "condition": "${Variables.runCountReadiness}",
          "templateSourceId": "${Variables.templateSourceId}",
          "dataspace": "${Variables.dataspace}",
          "statusList": ["SuccessStatus", "SuccessWithWarningsStatus"]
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
| `name` | (Required) The name of the readiness check. The result is stored in the app context as `${Readiness.AppCountReadiness1}`. |
| `templateSourceId` | (Optional) The template source ID to count apps for. If not provided, the current template is used. |
| `dataspace` | (Optional) A data space name to narrow the search to apps within that data space. |
| `statusList` | (Optional) A list of app statuses to include in the count. Supported values include `SuccessStatus` and `SuccessWithWarningsStatus`. |
| `condition` | (Optional) An EL expression, evaluated at runtime, that determines whether to run this readiness check or not. |
| `valueOnError` | (Optional) A default value to use if the readiness check encounters a transient error. When omitted, the check resolves to `0` on error. |

**note:** Set `runAs` to `CurrentUser` so that this node runs with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## App Context Values
| App Context Value | Definition |
| --------- | ---------- |
| `Readiness.<name>` | An integer count of apps matching the criteria found in the org. |

## On Failure

Failure handling depends on whether `valueOnError` is defined:

- If no `valueOnError` is defined, the result is passed through as it is. A failed check returns `FAIL_TERMINAL` and the chain stops.
- If `valueOnError` is present and the task succeeded, the result is passed through as it is.
- If `valueOnError` is present and the task failed for any reason, the task returns `WARN_AND_CONTINUE` and passes along the error message. `valueOnError` is written to the app context so that downstream nodes can continue.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)