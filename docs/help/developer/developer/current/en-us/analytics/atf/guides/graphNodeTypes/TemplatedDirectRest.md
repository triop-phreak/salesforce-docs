---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9ab6462c0a391dab9d15a9b29469e01241a19389950bf5a3042915ba2ab590d
title: TemplatedDirectRest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/TemplatedDirectRest.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/TemplatedDirectRest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06a0cfed3ef8ea67865dec936d6dde630ad5100425b14f3a44d51aeba676b66d
products:
  - CRM Analytics
---
# TemplatedDirectRest

Use this node to call a specified server-relative URI as a simulated HTTP request and save the result into the app context. The payload (POST, PUT, PATCH) can use template features (rules, EL expression resolution, etc.) and is not restricted in size.

## Asset Type Name for Rules

Not supported

## Example Definition in `chain.json`
```json
{
  "name": "create_account",
  "label": "Creates an Account",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "create_account": {
        "graphNodeType": {
          "name": "TemplatedDirectRest"
        },
        "parameters": {
          "name": "create_account",
          "file": "directrest/create_account.json",
          "uri": "/sobjects/Account",
          "method": "POST",
          "apiVersion": 67.0,
          "phases": ["validate", "execute"],
          "expectedStatusCodes": [201, 204]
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
| `name` | (Required) The developer name for this direct REST task. |
| `file` | (Required) The path to the JSON file containing the request payload. This file supports template features (rules, EL expressions). |
| `uri` | (Required) The server-relative URI to call (e.g. `/sobjects/Account`). |
| `method` | (Required) The HTTP method to use. Supported values include `GET`, `POST`, `PUT`, `PATCH`, and `DELETE`. |
| `apiVersion` | (Optional) The API version to use for the request, such as`67.0`. |
| `phases` | (Optional) An array of phases during which this task should execute. Supported values include `validate` and `execute`. |
| `expectedStatusCodes` | (Optional) An array of HTTP status codes considered successful, such as `[201, 204]`. |
| `condition` | (Optional) An EL expression, evaluated at runtime, that determines whether to execute this request or not. |

**note:** Set `runAs` to `CurrentUser` so that this node runs with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## App Context Values

The response is stored in the app context under the node name.

## On Failure

If this task fails, it returns a `FAIL_TERMINAL` status. The chain stops and no downstream nodes run.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)