---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 500e4d18d07781412e963ce077267227d758f910fcf41d8277bbc4b214c7226e
title: BaseTemplateInstalledReadiness
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/BaseTemplateInstalledReadiness.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/BaseTemplateInstalledReadiness.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cfaa121dd2db6d0d383b782e2016007f7e922c0dd8a3b8d497cf650c3a5ce4e0
products:
  - CRM Analytics
---
# BaseTemplateInstalledReadiness

Use this node to validate whether a base template is installed in a given data space. Add this readiness check to allow users to validate template installation feasibility using the `/app-framework/template/readiness` API.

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
      "readiness_check": {
        "graphNodeType": {
          "name": "BaseTemplateInstalledReadiness"
        },
        "parameters": {
          "name": "SDMCheck",
          "dataspace": "${Variables.dataspace}",
          "baseTemplateId": "myBaseTemplate",
          "valueOnError": {
            "SDMCheck": false
          }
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
| `name` | (Required) The name of the readiness check. The result is stored in the app context as `${Readiness.SDMCheck}`. |
| `dataspace` | (Required) The data space name to check for the base template installation. Usually references a variable such as `${Variables.dataspace}`. |
| `baseTemplateId` | (Required) The template source ID of the base template to check for. |
| `valueOnError` | (Optional) A map of readiness check names to default boolean values if the check encounters an error. |
| `condition` | (Optional) An EL expression, evaluated at runtime, that determines whether to run this readiness check or not. |

**note:** Set `runAs` to `CurrentUser` so that this node runs with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## App Context Values
| App Context Value | Definition |
| --------- | ---------- |
| `Readiness.<name>` | A boolean indicating whether the base template is installed in the given data space (`true`) or not (`false`). |


## On Failure

Failure handling depends on whether `valueOnError` is defined:

- If no `valueOnError` is defined, the result is passed through as it is. A failed check returns `FAIL_TERMINAL` and the chain stops.
- If `valueOnError` is present and the task succeeded, the result is passed through as it is.
- If `valueOnError` is present and the task failed for any reason, the task returns `WARN_AND_CONTINUE` and passes along the error message. `valueOnError` is written to the app context so that downstream nodes can continue.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)