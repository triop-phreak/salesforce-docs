---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35fedb39a27ecfc73b4e09a4502fcd9e6c1e2ae4a3c75521bce4eded113f829a
title: FlowDefinitionUpsert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/FlowDefinitionUpsert.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/FlowDefinitionUpsert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 175c5a085af0b3a6758aaec905c4cba372375b5f93dbb74b7a7f47b3c3fc9495
products:
  - CRM Analytics
---
# FlowDefinitionUpsert

Use this node to create or update a Salesforce flow definition.

## Asset Type Name for Rules

`flowdefinition`

## Example Definition in `chain.json`
```json
{
  "name": "create_flow",
  "label": "Creates a Flow Definition",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "upsert_flow": {
        "graphNodeType": {
          "name": "FlowDefinitionUpsert"
        },
        "parameters": {
          "name": "createContentFlow",
          "label": "Create Content Flow",
          "file": "flows/create_content_flow.xml",
          "devName": "createContentFlow"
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
| `name` | (Required) The template asset name for the flow. |
| `label` | (Optional) The label for the flow. |
| `file` | (Required) The path to the XML file that contains the flow definition. |
| `devName` | (Required) The developer name for the flow. |
| `condition` | (Optional) An EL expression, evaluated at runtime, that determines whether to upload this CSV or not. |

**note:** Set `runAs` to `CurrentUser` so that this node runs with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## App Context Values
Flows created from a template get an entry in the App Context if they are successful.  These entries are keyed off of the template specific asset name and contain information about the instance that was created.

| App Context Value | Definition |
| --------- | ---------- |
| `App.FlowDefinitions.<template specific asset name>.Id` | The ID of the created flow. |
| `App.FlowDefinitions.<template specific asset name>.Name` | The developer name of the created flow. |
| `App.FlowDefinitions.<template specific asset name>.Label` | The label of the created flow. |

## On Failure

If this task fails, it returns a `FAIL_TERMINAL` status. The chain stops and no downstream nodes run.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)