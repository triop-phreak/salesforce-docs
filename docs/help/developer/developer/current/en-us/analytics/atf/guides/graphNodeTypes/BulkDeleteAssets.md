---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7772a02f21e2fa19d3ac22148d047a349f377b2a50d6a281e629667aa831d7ee
title: BulkDeleteAssets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/BulkDeleteAssets.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/BulkDeleteAssets.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41ca1f73e2274811a89f96c1c941d79723c09665b4b1b6393fc4d1f9c852bcf9
products:
  - CRM Analytics
---
# BulkDeleteAssets

Use this node to specify which assets are deleted when the delete app function is called.  This removes dashboards, visualizations, semantic models, and workspaces.

## Asset Type Name for Rules

Not supported

## Example Definition in `chain.json`
```json
{
  "name": "Delete Templated App",
  "label": "Deletes the templated app and all of its assets",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "delete_assets": {
        "graphNodeType": {
          "name": "BulkDeleteAssets"
        },
        "parameters": {
          "assetTypes": []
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
| `assetTypes` | (Required) A list of asset types to delete. An empty list deletes all asset types.|
| `condition` | (Optional) An EL expression, evaluated at runtime, that determines whether to upload this CSV or not. |

**note:** Set `runAs` to `CurrentUser` so that deletion is limited to the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user, which fails security review in delete chains.

## App Context Values

Nothing added to App Context.

## On Failure

If this task fails, it returns a `FAIL_TERMINAL` status. The chain stops and no downstream nodes run.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)
