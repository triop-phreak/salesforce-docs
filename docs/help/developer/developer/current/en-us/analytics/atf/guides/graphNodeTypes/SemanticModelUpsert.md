---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6df42dee5f10d530f2739f2e3cd1941f7c603391987be70abc4f59d0e5c7869
title: SemanticModelUpsert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/SemanticModelUpsert.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/SemanticModelUpsert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bb6985b0ab990f1c802f6596f196116e2db0b16cb1c668cfbb243e615419dae
products:
  - CRM Analytics
---
# SemanticModelUpsert

Use this node to create or update a semantic model.

## Asset Type Name for Rules

`semanticmodel`

## Example Definition in `chain.json`
```json
{
  "name": "create_a_sdm",
  "label": "Creates a Simple SDM",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "upsert_sdm1": {
        "graphNodeType": {
          "name": "SemanticModelUpsert"
        },
        "parameters": {
          "name": "Test_Sample",
          "label": "Test Sample",
          "file": "sdms/sdm.json",
          "semanticMetrics" : [
            "MySemanticMetric"
          ]
        },
        "sources": [],
        "runAs": "CurrentUser"
      }
    }
  }
}
```

## Example Definition with Locked Capabilities in `chain.json`

Lock the capabilities for a semantic model to make it read-only for end users.

```json
{
  "name": "create_a_sdm",
  "label": "Creates a Simple SDM",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "upsert_sdm1": {
        "graphNodeType": {
          "name": "SemanticModelUpsert"
        },
        "parameters": {
          "name": "Test_Sample",
          "label": "Test Sample",
          "file": "sdms/sdm.json",
          "capabilities": {
            "deleteLocked": "true",
            "editLocked": "true"
          },
          "semanticMetrics" : [
            "MySemanticMetric"
          ]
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
| `name` | (Required) The developer name for the semantic model. |
| `label` | (Required) The label for the semantic model. This is the label that appears in app logs and app install history. |
| `file` | (Required) The path to the JSON file that contains the semantic model representation. |
| `capabilities` | (Optional) The capabilities for the semantic model. Supported string values include `deleteLocked`, `editLocked`, and `dataKitLocked`. When set to `"true"`, a semantic model can't be altered by an end-user.|
| `condition`	| (Optional) An EL expression, evaluated at runtime, that determines whether to create or upgrade this semantic model or not. |
| `semanticMetrics`	| (Optional) A list of metric names associated with the semantic model. |

**note:** Set `runAs` to `CurrentUser` so that this node runs with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## App Context Values
Semantic models created from a template get an entry in the App Context if they are successful.  These entries are keyed off of the template specific asset name and contain information about the instance that was created.

| App Context Value | Definition |
| --------- | ---------- |
| `App.SemanticModels.<template specific asset name>.Id` | The ID of the created semantic model. |
| `App.SemanticModels.<template specific asset name>.Name` | The developer name of the created semantic model. |
| `App.SemanticModels.<template specific asset name>.Label` | The label of the created semantic model. |
| `App.SemanticModels.<template specific asset name>.Namespace` | The namespace of the created semantic model. |
| `App.SemanticModels.<template specific asset name>.FullyQualifiedName` | The fully qualified name of the created semantic model. |

## On Failure

If this task fails, it returns a `FAIL_TERMINAL` status. The chain stops and no downstream nodes run.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)