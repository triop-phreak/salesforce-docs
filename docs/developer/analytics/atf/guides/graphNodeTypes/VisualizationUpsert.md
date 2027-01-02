---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c467aa1188db9593f19141bf195478a7e308198d9dd909bb01b742bbed75ebd
title: VisualizationUpsert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/VisualizationUpsert.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/VisualizationUpsert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91e9696a8adbaa01f143b0ded12977ebe1af1eb7ee1f0824f2006ca7275793d6
products:
  - CRM Analytics
---
# VisualizationUpsert

Use this node to create or update a Tableau Next visualization.

## Asset Type Name for Rules

`visualization`

## Example Definition in `chain.json`
```json
{
  "name": "create_visualization",
  "label": "Creates Visualization",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "upsert_workspace1": {
        "graphNodeType": {
          "name": "WorkspaceUpsert"
        },
        "parameters": {
          "name": "myworkspace",
          "label": "My Workspace",
          "file": "workspaces/workspace.json"
        },
        "sources": [],
        "runAs": "CurrentUser"
      },
      "upsert_sdm1": {
        "graphNodeType": {
          "name": "SemanticModelUpsert"
        },
        "parameters": {
          "name": "Test_Sample",
          "label": "Test Sample",
          "file": "sdms/sdm.json"
        },
        "sources": ["upsert_workspace1"],
        "runAs": "CurrentUser"
      },
      "upsert_visualization1": {
        "graphNodeType": {
          "name": "VisualizationUpsert"
        },
        "parameters": {
          "name": "myvisualization",
          "label": "My Visualization",
          "file": "visualizations/visualization1.json"
        },
        "sources": ["upsert_sdm1"],
        "runAs": "CurrentUser"
      }
    }
  }
}
```

## Parameters
| Parameter | Definition |
| --------- | ---------- |
| `name` | (Required) The developer name for the visualization. |
| `label` | (Required) The label for the visualization. This is the label that appears in app logs and app install history. |
| `file` | (Required) The path to the JSON file that contains the visualization representation. |
| `condition` | (Optional) An EL expression, evaluated at runtime, that determines whether to create or upgrade this visualization or not. |

**note:** Set `runAs` to `CurrentUser` so that this node runs with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## App Context Values

Visualizations created from a template get an entry in the App Context if they are successful.  These entries are keyed off of the template specific asset name and contain information about the instance that was created.

| App Context Value | Definition |
| --------- | ---------- |
| `App.Visualizations.<template specific asset name>.Id` | The ID of the created visualization. |
| `App.Visualizations.<template specific asset name>.Name` | The developer name of the created visualization. |
| `App.Visualizations.<template specific asset name>.Label` | The label of the created visualization. |

## On Failure

If this task fails, it returns a `FAIL_TERMINAL` status. The chain stops and no downstream nodes run.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)