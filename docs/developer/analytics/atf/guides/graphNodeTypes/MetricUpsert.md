---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 773284c9aa9d82f09d4b43a3e08a60aa5a5e29dcb3ade7d2386f0d137dd8b679
title: MetricUpsert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/MetricUpsert.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/MetricUpsert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c3a850f905d9a443f6c5f3c0be4db7ff823c23b9a4de0000a164f1dbf039c87
products:
  - CRM Analytics
---
# MetricUpsert

Use this node to create or update a metric to a semantic model.

## Asset Type Name for Rules

`Metric`

## Example Definition in `chain.json`
```json
{
  "name": "create_metric",
  "label": "Creates a Metric",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "upsert_metric": {
        "graphNodeType": {
          "name": "MetricUpsert"
        },
        "parameters": {
          "name": "MyMetric",
          "label": "My Metric",
          "file": "metrics/metric.json",
          "targetSdmApiName": "${Variables.TestSDMApiName}"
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
| `name` | (Required) The developer name for the metric. |
| `label` | (Required) The label for the metric. |
| `file` | (Required) The path to the JSON file containing the metric definition. |
| `targetSdmApiName` | (Required) The API name of the semantic model to add the metric to. |
| `condition` | (Optional) An EL expression, evaluated at runtime, that determines whether to create this metric or not. |

**note:** Set `runAs` to `CurrentUser` so that this node runs with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## App Context Values

Metrics created from a template get an entry in the App Context if they are successful.  These entries are keyed off of the template specific asset name and contain information about the instance that was created.

| App Context Value | Definition |
| --------- | ---------- |
| `App.Metrics.<template specific asset name>.Id` | The ID of the created metric. |
| `App.Metrics.<template specific asset name>.Name` | The developer name of the created metric. |

## On Failure

If this task fails, it returns a `FAIL_TERMINAL` status. The chain stops and no downstream nodes run.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)
