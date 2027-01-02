---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1510148daa4442b9e1b9226c1636faa62e3ce3abb699b5e596a1651c148d5826
title: OrgPreferenceReadiness
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/OrgPreferenceReadiness.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/OrgPreferenceReadiness.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b051cf4e7de0d4de7a32b8267c02a13bdc65a5880e9d42c841bca5b0a65ba637
products:
  - CRM Analytics
---
# OrgPreferenceReadiness

Use this node to inspect preferences in the org before the app is created.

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
          "name": "OrgPreferenceReadiness"
        },
        "parameters": {
          "name": "RequiredChecks",
          "preferenceNames": ["S1DesktopEnabled","InsightsEnabled"]
        },
        "sources": [],
        "runAs": "CurrentUser"
      },
      "readiness_check2": {
        "graphNodeType": {
          "name": "OrgPreferenceReadiness"
        },
        "parameters": {
          "name": "OptionalCheck1",
          "preferenceNames": ["${Variables.optionalPreference1}"],
          "condition": "${Readiness.RequiredChecks.InsightsEnabled}",
          "valueOnError": {"${Variables.optionalPreference1}":  false}
        },
        "sources": ["readiness_check1"],
        "runAs": "CurrentUser"
      }
    }
  }
}
```

## Parameters
| Parameter | Definition |
| --------- | ---------- |
| `name` | (Required) The name of the readiness check. For example, the result of `readiness_check1` is stored as `${Readiness.RequiredChecks}`. |
| `preferenceNames` | (Required) A non-empty list of org preference names to check. |
| `condition` |	(Optional) An EL expression, evaluated at runtime, that determines whether to run this readiness check task or not. |
| `valueOnError` | (Optional) A `Map<String, Boolean>` containing the default values of each of the org preference check in the event of an error or failure. Each key in the map must be defined in the `preferenceNames` attribute. |

**note:** Set `runAs` to `CurrentUser` so that this node runs with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## App Context Values
| App Context Value | Definition |
| --------- | ---------- |
| `Readiness.RequiredChecks.<PreferenceName>`	| A boolean value that indicates whether the preference is enabled (`true`) or not (`false`). |


## On Failure

Failure handling depends on whether `valueOnError` is defined:

- If no `valueOnError` is defined, the result is passed through as it is. A failed check returns `FAIL_TERMINAL` and the chain stops.
- If `valueOnError` is present and the task succeeded, the result is passed through as it is.
- If `valueOnError` is present and the task failed for any reason, the task returns `WARN_AND_CONTINUE` and passes along the error message. `valueOnError` is written to the app context so that downstream nodes can continue.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)