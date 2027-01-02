---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b215d4d0b4c23642a46b191670232a4a3d9f70488d9eea2d89135f7eb4bd2ee
title: DataKitInstall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/DataKitInstall.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/DataKitInstall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64d5ae7c40a827fb617c2e12a30b2c268714425bb8ce6dc9e9d1e66fb9f21466
products:
  - CRM Analytics
---
# DataKitInstall

Use this node to install (deploy) a Data 360 data kit into a target data space. The task calls the Data 360 deploy endpoint and polls until the deployment job reaches a terminal status.

## Asset Type Name for Rules

`datakit`

## Example Definition in `chain.json`
```json
{
  "name": "create_datakit_app",
  "label": "Creates an App that installs a DataKit",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "install_data_kit": {
        "graphNodeType": {
          "name": "DataKitInstall"
        },
        "parameters": {
          "dataKitDevName": "${Variables.dataKitDevName}",
          "dataSpaceName": "${Variables.dataSpaceName}"
        },
        "sources": [],
        "runAs": "CurrentUser"
      }
    }
  }
}
```

### Example Definition with Deploy Inputs
```json
{
  "name": "create_datakit_app_with_connectors",
  "label": "Creates an app that installs a data kit with connector inputs",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "install_data_kit": {
        "graphNodeType": {
          "name": "DataKitInstall"
        },
        "parameters": {
          "dataKitDevName": "${Variables.dataKitDevName}",
          "dataSpaceName": "${Variables.dataSpaceName}",
          "deployInputs": {
            "crmConnector": "${Variables.crmConnectorName}",
            "b2cCommerceConnector": "${Variables.b2cConnectorName}"
          }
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
| `dataKitDevName` | (Required) The developer name of the Data 360 data kit to install. |
| `dataSpaceName` | (Required) The name of the data space where the data kit is installed. |
| `deployInputs` | (Optional) A `Map<String, String>` of connector inputs to pass to the request. Valid values are `crmConnector`, `webAndMobileAppsConnector`, `ingestionAPIConnector`, and `b2cCommerceConnector`. Valid keys are defined by the Data 360 install resource; unknown keys are rejected at deploy time. |
| `condition` | (Optional) An EL expression, evaluated at runtime, that determines whether to install this data kit or not. |

**note:** Set `runAs` to `CurrentUser` so that this node runs with the permissions of the user installing the app. If you omit `runAs`, the node runs as `AutoProc`, a system user.

## Behavior

- **Idempotent.** If the data kit is already installed in the target data space, the task skips with status `SKIPPED` and does not issue a POST.
- **Race-safe.** If another process is concurrently installing the same data kit, the task falls back to kit-version polling instead of failing.
- **Polling.** The task polls every 30 seconds for up to 60 attempts (30 minutes). It polls the Data 360 deployment job status endpoint; if the job ID is not found, it falls back to polling the kit's installed version.

## App Context Values

No app context values are stored.

## On Failure

If this task fails, it returns a `FAIL_TERMINAL` status. The chain stops and no downstream nodes run.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)
