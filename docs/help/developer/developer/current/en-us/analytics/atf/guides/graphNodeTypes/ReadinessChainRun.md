---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3eae2cbf927eaa560bf202a33f1d219fc323e754b0526eea88d25fcf4cd2c35d
title: ReadinessChainRun
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/ReadinessChainRun.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/ReadinessChainRun.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d4c7dfbf9e6cbdad15d85da2268f7250087d196a7baab2b3cea01c8db44bad3
products:
  - CRM Analytics
---
# ReadinessChainRun

Use this node to run template readiness checks for the current or another template. This task polls every 30 seconds for a maximum of 300 attempts before failing. This task supports installation in the current org or Data 360 Home org only.

## Asset Type Name for Rules

Not supported

## Example Definition in `chain.json`
```json
{
  "name": "run_readiness",
  "label": "Run readiness chain",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "run_readiness": {
        "graphNodeType": {
          "name": "ReadinessChainRun"
        },
        "parameters": {
          "name": "RunReadinessChain",
          "destination": "CurrentOrg",
          "body": {
            "templateValues": "${Variables}",
            "chainName": "readinessChainName"
          },
          "file": "readiness_payload.json",
          "condition": "${!Variables.skipReadinessChain}",
          "templateIdOrApiName": null,
          "maxRetries": 10
        },
        "sources": [],
        "runAs": "CurrentUser"
      }
    }
  }
}
```

### Example File Payload (`readiness_payload.json`)
```json
{
  "templateValues": "${Variables}",
  "chainName": "optionalReadinessChainName"
}
```

## Parameters
| Parameter | Definition |
| --------- | ---------- |
| `name` | (Required) The developer name for this readiness chain run task. This is used to store the result in the app context, for example `${Readiness.RunReadinessChain}`.|
| `body` | (Optional) The readiness payload, usually template values to pass to the readiness chain, and optionally the readiness chain name. This takes precedence over `file`. |
| `file` | (Optional) The path to a JSON file containing the readiness payload, usually template values to pass to the readiness chain, and optionally the readiness chain name. If `body` is set, this is ignored. |
| `destination` | (Optional) Where to run the readiness chain. Supported values are `CurrentOrg` and `DataCloudHomeOrg`, defaults to `CurrentOrg`. |
| `templateIdOrApiName` | (Optional) The template ID or API name to run readiness for. If `null` or omitted, readiness is run for the current template. |
| `maxRetries` | (Optional) The maximum number of polling attempts. Defaults to 300 if not specified. |
| `condition` | (Optional) An EL expression, evaluated at runtime, that determines whether to run this readiness chain or not. |
| `valueOnError` | (Optional) A `Map<String, Boolean>` containing the default values of each of the org preference check in the event of an error or failure. Each key in the map must be defined in the `preferenceNames` attribute. |

One of `body` or `file` is required.

**note:** Set `runAs` to `CurrentUser` so that this node runs with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## Behavior

- **Polling.** The task polls every 30 seconds for up to the configured `maxRetries` attempts until the readiness chain reaches a terminal status.
- **Destination-aware.** Only `CurrentOrg` and `DataCloudHomeOrg` are supported.

## App Context Values

| App Context Value | Definition |
| --------- | ---------- |
| `Readiness.<name>`	| The results of the readiness chain's `Readiness` state. |


## On Failure

Failure handling depends on whether `valueOnError` is defined:

- If no `valueOnError` is defined, the result is passed through as it is. A failed check returns `FAIL_TERMINAL` and the chain stops.
- If `valueOnError` is present and the task succeeded, the result is passed through as it is.
- If `valueOnError` is present and the task failed for any reason, the task returns `WARN_AND_CONTINUE` and passes along the error message. `valueOnError` is written to the app context so that downstream nodes can continue.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)