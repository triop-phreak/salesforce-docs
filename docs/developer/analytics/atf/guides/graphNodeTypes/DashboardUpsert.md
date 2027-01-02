---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 224ee893b52088063921d2adcb0bae530775be57966ef639b518c4f3918034de
title: DashboardUpsert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/DashboardUpsert.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/DashboardUpsert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e33bf43ad102710087696e9cbe51e5a44c712792890f516ca71903d16485c1c5
products:
  - CRM Analytics
---
# DashboardUpsert

Use this node to create or update a Tableau Next dashboard.

## Asset Type Name for Rules

`dashboard`

## Example Definition in `chain.json`
```json
{
  "name": "dashboard_example",
  "label": "Creates A Dashboard",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "upsert_dashboard1": {
        "graphNodeType": {
          "name": "DashboardUpsert"
        },
        "parameters": {
          "name": "dashboard_name",
          "label": "dashboard label",
          "file": "dashboards/dashboard.json"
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
| `name` | (Required)	The template specific asset name.  NOTE: this value isn't used as the name of the created dashboard.  The dashboard name is generated from the `label` value in the dashboard input JSON.  The `name` is considered the `templateAssetSourceName` that is used to define a specific dashboard in context. |
| `label` |	(Required) The template specific label.  NOTE: this value isn't used as the label of the created dashboard.  This is the label that appears in app logs and app install history. |
| `file` | (Required) The path to the JSON file that contains the dashboard representation. |
| `condition`	| (Optional) An EL expression, evaluated at runtime, that determines whether to create or upgrade this dashboard or not. |

**note:** Set `runAs` to `CurrentUser` so that this node runs with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## App Context Values

Dashboards created from a template get an entry in the App Context if they are successful.  These entries are keyed off of the template specific asset name and contain information about the instance that was created.

| App Context Value | Definition |
| --------- | ---------- |
| `App.Dashboards.<template specific asset name>.Id`	| The ID of the created dashboard.|
| `App.Dashboards.<template specific asset name>.Name` | The name of the created dashboard.  This is generated from the `label` value in the dashboard input JSON. |
| `App.Dashboards.<template specific asset name>.Label` |	The label of the created dashboard.  This is the `label` value in the dashboard input JSON. |

## On Failure

If this task fails, it returns a `FAIL_TERMINAL` status. The chain stops and no downstream nodes run.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)