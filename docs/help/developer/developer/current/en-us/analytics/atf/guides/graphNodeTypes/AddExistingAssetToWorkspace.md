---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c506efcedce04d8dce178093ea2cfcad45675659567d13e5437e4483da16f440
title: AddExistingAssetToWorkspace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/AddExistingAssetToWorkspace.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/AddExistingAssetToWorkspace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb70be2e1ebf7b827be39a68fa183f360bdca1a52fb5ea5642c4567209875a50
products:
  - CRM Analytics
---
# AddExistingAssetToWorkspace

Use this node to add an existing asset to a workspace created by this template. Generally used to add assets not created from the template to the app. These assets become part of the app and behave as if they were originally created from the template. They can be upgraded and are deleted when the app is deleted.


## Asset Type Name for Rules

Not supported

## Example Definition in `chain.json`
```json
{
  "name": "add_existing_assets",
  "label": "Adds existing assets to workspace",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "upsert_workspace1": {
        "graphNodeType": {"name": "WorkspaceUpsert"},
        "parameters": {
          "name": "myworkspace",
          "label": "My Workspace",
          "file": "workspaces/workspace1.json"
        },
        "sources": [],
        "runAs": "CurrentUser"
      },
      "add_existing_sdm_to_workspace": {
        "graphNodeType": {
          "name": "AddExistingAssetToWorkspace"
        },
        "parameters": {
          "workspace": "myworkspace",
          "assets": [
            {
              "apiName": "${Variables.mysdm}",
              "templateAssetName": "ExistingSDM",
              "assetType": "SemanticModel",
              "usageType": "Referenced"
            }
          ]
        },
        "sources": [
          "upsert_workspace1"
        ],
        "runAs": "CurrentUser"
      }
    }
  }
}
```

## Parameters
| Parameter | Definition |
| --------- | ---------- |
| `workspace` | (Required) The `name` of a workspace node defined earlier in the same chain. The existing asset is added to this workspace. |
| `assets` | (Required) An array of asset objects to add to the workspace. Each object contains `apiName`, `templateAssetName`, `assetType`, and `usageType`. |
| `assets[].apiName` | (Required) The API name of the existing asset to add. Usually references a variable (e.g. `${Variables.mysdm}`). |
| `assets[].templateAssetName` | (Required) A template-specific name used to track this asset within the app. |
| `assets[].assetType` | (Required) The type of the asset. Supported values include `SemanticModel`. |
| `assets[].usageType` | (Required) How the asset is used in the workspace. Supported values include `Referenced`. |
| `condition` | (Optional) An EL expression, evaluated at runtime, that determines whether to add this asset or not. |

**note:** Set `runAs` to `CurrentUser` so that the assets are added to the workspace with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## App Context Values
| App Context Value | Definition |
| --------- | ---------- |
| `App.<AssetType>.<templateAssetName>.Id` | The ID of the asset added to the workspace. |
| `App.<AssetType>.<templateAssetName>.Name` | The developer name of the asset added to the workspace. |

## On Failure

If this task fails, it returns a `FAIL_TERMINAL` status. The chain stops and no downstream nodes run.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)