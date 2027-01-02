---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93a5465bbec322a31552e434823d946cab2c3cf452618e446c0e5a8e671ec4ec
title: SemanticDataModelReadiness
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/SemanticDataModelReadiness.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/SemanticDataModelReadiness.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ee1a9a2a3a624deea0c456beed13576a8ad01c39b237e63c1c93ffd7be4788b
products:
  - CRM Analytics
---
# SemanticDataModelReadiness

Use this node to validate that the data model objects (DMO) referenced in the semantic model exist and have the correct field mappings.

## Asset Type Name for Rules

`semanticmodel`

## Example Definition in `chain.json`
```json
{
  "name": "sdm_readiness",
  "label": "Validates a semantic model",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "sdm_setup_and_readiness": {
        "graphNodeType": {
          "name": "SemanticDataModelReadiness"
        },
        "parameters": {
          "name": "Test_SampleCheck",
          "sdmParam": {
            "name": "Test_SampleCheck",
            "file": "sms/sdm.json"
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
| `name` | (Required) The developer name for the semantic model. The result is stored in the app context as `${Readiness.Test_SampleCheck}`.|
| `sdmParam`  | (Required) The parameters for the semantic model. |
| `sdmParam.name`  | (Required) The name for the semantic model file. This is used by the rules to determine which files to run a rule against. |
| `sdmParam.file` | (Required) The path to the JSON file that contains the semantic model input representation. This must be a semantic data model file used in app creation. |
| `condition`	| (Optional) An EL expression, evaluated at runtime, that determines whether to validate this semantic data model or not. |
| `valueOnError` | (Optional) A `Map<String, Boolean>` containing the default values of each of the org preference check in the event of an error or failure. Each key in the map must be defined in the `preferenceNames` attribute. |

**note:** Set `runAs` to `CurrentUser` so that this node runs with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## App Context Values
| App Context Value | Definition |
| --------- | ---------- |
| `Readiness.<dev name for SDM check>` | Indicates whether all DMOs in the semantic data model exist and the required fields are mapped (`true`) or not (`false`). |
| `Readiness.<dev name for SDM check>.<DMO name>` | A list of any missing fields. If the DMO doesn't exist in the org, a full list of the DMO fields is returned. |

## On Failure

Failure handling depends on whether `valueOnError` is defined:

- If no `valueOnError` is defined, the result is passed through as it is. A failed check returns `FAIL_TERMINAL` and the chain stops.
- If `valueOnError` is present and the task succeeded, the result is passed through as it is.
- If `valueOnError` is present and the task failed for any reason, the task returns `WARN_AND_CONTINUE` and passes along the error message. `valueOnError` is written to the app context so that downstream nodes can continue.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)