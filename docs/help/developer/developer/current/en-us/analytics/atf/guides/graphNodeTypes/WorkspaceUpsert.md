---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 006d5ec0c44b05465c6e3542a392119061fab0f5886d9bb7ebb93b77135ad519
title: WorkspaceUpsert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/WorkspaceUpsert.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/WorkspaceUpsert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fbd497fbca3c0f8d032e231aca2152e3ba5a9547a5df06eceb07b2638ef9ecf4
products:
  - CRM Analytics
---
# WorkspaceUpsert

Use this node to create or update a Tableau Next workspace.

## Asset Type Name for Rules

`workspace`

## Example Definition in `chain.json`
```json
{
  "name": "create_workspace",
  "label": "Creates Workspace",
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
          "file": "workspaces/workspace.json",
          "assets": {
            "name": "MySemanticModel",
            "assetType": "SemanticModel",
            "usageType": "Referenced"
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
| `name` | (Required) The developer name for the workspace. |
| `label` | (Required) The label for the workspace. This is the label that appears in app logs and app install history. |
| `file` | (Required) The path to the JSON file that contains the workspace input representation. |
| `condition` | (Optional) An EL expression, evaluated at runtime, that determines whether to create or upgrade this workspace or not. |
| `assets` | (Optional) An array describing which assets are contained in or referenced by this workspace. |
| `assets.name` | (Required) The developer name of the asset. |
| `assets.assetType`| (Required) The asset type. |
| `assets.usageType` | (Required) The asset usage type. Valid usage type values are `Created` and `Referenced`. |

**note:** Set `runAs` to `CurrentUser` so that this node runs with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## App Context Values
Workspaces created from a template get an entry in the App Context if they are successful.  These entries are keyed off of the template specific asset name and contain information about the instance that was created.

| App Context Value | Definition |
| --------- | ---------- |
| `App.Workspaces.<template specific asset name>.Id` | The ID of the created workspace. |
| `App.Workspaces.<template specific asset name>.Name` | The developer name of the created workspace. |
| `App.Workspaces.<template specific asset name>.Label` | The label of the created workspace. |

## On Failure

If this task fails, it returns a `FAIL_TERMINAL` status. The chain stops and no downstream nodes run.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)