---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8063275cad1b2ee21dc85e64f02b819661c208dc4fe2d4e381cad6819c5b9523
title: VisualizationDelete
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/VisualizationDelete.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/VisualizationDelete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f7443655cf7fd684493353c632dd93fb6f966b2c785cd0bac4d541cecf28d3f
products:
  - CRM Analytics
---
# VisualizationDelete

Use this node to delete visualizations from an app. You can delete all visualizations or selectively delete specific visualizations by specifying their template asset names.

## Asset Type Name for Rules

`visualization`

## Example Definition in `chain.json`

Delete all the visualizations for an app or only delete specific visualizations by name with `templateAssetNames`.

### Delete All Visualizations
```json
{
  "name": "delete_all_visualizations",
  "label": "Deletes All Visualizations",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "delete_visualization": {
        "graphNodeType": {
          "name": "VisualizationDelete"
        },
        "parameters": {
          "condition": "${Variables.shouldDeleteVisualizations}"
        },
        "sources": [],
        "runAs": "CurrentUser"
      }
    }
  }
}
```

### Delete Specific Visualizations
```json
{
  "name": "selective_delete_visualization",
  "label": "Selectively Deletes Specific Visualizations",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "delete_visualization": {
        "graphNodeType": {
          "name": "VisualizationDelete"
        },
        "parameters": {
          "templateAssetNames": ["my_visualization"]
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
| `condition` | (Optional) An EL expression, evaluated at runtime, that determines whether to execute the delete operation or not. If the condition evaluates to `false`, the node is skipped. |
| `templateAssetNames` | (Optional) A list of template asset names to selectively delete. When specified, only the visualizations matching these template asset names are deleted. When omitted or empty, all visualizations in the app are deleted. |

**note:** Set `runAs` to `CurrentUser` so that deletion is limited to the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user, which fails security review in delete chains.

## App Context Values

Nothing added to App Context.

## On Failure

If this task fails, it returns a `FAIL_TERMINAL` status. The chain stops and no downstream nodes run.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)