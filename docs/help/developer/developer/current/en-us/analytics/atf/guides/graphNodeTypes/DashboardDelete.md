---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a6b8dbc7f439907facbf4de2847386a41aebd78361b32be769cf3c653be312b
title: DashboardDelete
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/DashboardDelete.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/DashboardDelete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fad1a8ae61f236fb48b81191573fc153dacdd0356fea9779efaea5b02b113898
products:
  - CRM Analytics
---
# DashboardDelete

Use this node to delete dashboards from an app. You can delete all dashboards or selectively delete specific dashboards by specifying their template asset names.

## Asset Type Name for Rules

`dashboard`

## Example Definition in `chain.json`

Delete all the dashboards for an app or only delete specific dashboards by name with `templateAssetNames`.

### Delete All Dashboards
```json
{
  "name": "delete_all_dashboards",
  "label": "Deletes All Dashboards",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "delete_dashboard": {
        "graphNodeType": {
          "name": "DashboardDelete"
        },
        "parameters": {
          "condition": "${Variables.shouldDeleteDashboards}"
        },
        "sources": [],
        "runAs": "CurrentUser"
      }
    }
  }
}
```

### Delete Specific Dashboards
```json
{
  "name": "selective_delete_dashboard",
  "label": "Selectively Deletes Specific Dashboards",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "delete_dashboard": {
        "graphNodeType": {
          "name": "DashboardDelete"
        },
        "parameters": {
          "templateAssetNames": ["my_dashboard"]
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
| `templateAssetNames` | (Optional) A list of template asset names to selectively delete. When specified, only the dashboards matching these template asset names are deleted. When omitted or empty, all dashboards in the app are deleted. |

**note:** Set `runAs` to `CurrentUser` so that deletion is limited to the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user, which fails security review in delete chains.

## App Context Values

Nothing added to App Context.

## On Failure

If this task fails, it returns a `FAIL_TERMINAL` status. The chain stops and no downstream nodes run.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)