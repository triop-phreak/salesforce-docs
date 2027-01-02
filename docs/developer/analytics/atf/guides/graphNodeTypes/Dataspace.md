---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ddeb52d99a13a00249383a121c9a0006e042c9681f0f4cee2f5b240614fecdc0
title: Dataspace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/Dataspace.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/Dataspace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98ccee2176dd9a910f446e3300c66f9ae8c1d5c855c31e83ff7eaf98639ab20e
products:
  - CRM Analytics
---
# Dataspace

Use this node to fetch a Data 360 data space.

When this task runs successfully, the app context token can be used in the semantic data model template asset JSON, or in other assets.
`"dataspace": "${App.Dataspace.Name}"`.

Add this token to the templatized asset files for assets requiring data space support, such as semantic data models and batch data transforms.

## Asset Type Name for Rules

Not supported

## Example Definition in `chain.json`
```json
{
  "name": "fetch_dataspace",
  "label": "Gets a data space",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "fetch_dataspace": {
        "graphNodeType": {
          "name": "Dataspace"
        },
        "parameters": {
          "dataspace": "${Variables.MyDataspace}"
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
| `dataspace` | (Required) The data space name to add to the app context. |
| `condition` | (Optional) An EL expression, evaluated at runtime, that determines whether to fetch the data space name or not. |

**note:** Set `runAs` to `CurrentUser` so that this node runs with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## App Context Values
Data spaces get an entry in the App Context if the fetch is successful.

| App Context Value | Definition |
| --------- | ---------- |
| `App.Dataspace.Name` | The name of the data space. |
| `App.Dataspace.Prefix` | The prefix of the data space. |
| `App.Dataspace.PrefixWithUnderscore` | The prefix of the data space with an appended underscore. |

## On Failure

If this task fails, it returns a `FAIL_TERMINAL` status. The chain stops and no downstream nodes run.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)