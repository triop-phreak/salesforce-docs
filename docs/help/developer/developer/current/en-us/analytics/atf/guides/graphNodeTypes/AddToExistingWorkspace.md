---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9fea7f4dd20134889fc81ab6e2a9e8733cbc212c697848508fca74d2375af5f
title: AddToExistingWorkspace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/AddToExistingWorkspace.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/AddToExistingWorkspace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cefff785e0a21e1144e9a95ea2d13b7e030a97a056abcbab95132a124f43a27a
products:
  - CRM Analytics
---
# AddToExistingWorkspace

Use this node to add a list of assets to an existing Tableau Next workspace.

## Asset Type Name for Rules

Not supported

## Example Definition in `chain.json`
```json
{
  "name": "add_assets",
  "label": "Adds assets to a workspace",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "add_assets": {
        "graphNodeType": {
          "name": "AddToExistingWorkspace"
        },
        "parameters": {
          "apiName": "${Variables.myWorkspace}",
          "assets": [
            {
              "name": "Test_SDM",
              "assetType": "SemanticModel",
              "usageType": "Referenced"
            }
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
| `apiName` | (Required) The developer name for the workspace to add assets to. |
| `assets` | (Optional) An array describing which assets are contained in or referenced by the workspace. |
| `assets.name` | (Required) The developer name of the asset. |
| `assets.assetType`| (Required) The asset type. |
| `assets.usageType` | (Required) The asset usage type. Valid usage type values are `Created` and `Referenced`. |
| `condition` | (Optional) An EL expression, evaluated at runtime, that determines whether to upload this CSV or not. |

**note:** Set `runAs` to `CurrentUser` so that the assets are added to the workspace with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## App Context Values

Nothing added to App Context.

## On Failure

If this task fails, it returns a `FAIL_TERMINAL` status. The chain stops and no downstream nodes run.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)