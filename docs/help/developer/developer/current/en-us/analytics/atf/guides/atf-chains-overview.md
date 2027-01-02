---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 257c8340c72415084b2476a64b6fc3ab93d7870fb7f37153602cc2bd6e47af18
title: Orchestrate Templated App Assets with Chains
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/atf-chains-overview.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-chains-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ee34794468caf4d65fcf596b3129787fcd37ededf86f9ba694f1b578ccfcede
products:
  - CRM Analytics
---
# Orchestrate Templated App Assets with Chains

Use a `chain.json` file to define an ordered graph of nodes to create, update, or delete the templated app assets in the subscriber org. Your chain files act as the installation script for the template, making sure that the correct assets exist based on the subscriber org and on app and asset dependencies. A node is an entry in `definition.nodes`, and its graph node type, such as `DashboardUpsert`, is the task it runs.

Learn how to add your chains to `template-info.json`, structure your chain files, choose node types, and meet security review requirements.

## Add Chains to Your Template

Each template requires a `Create` chain. `OrgReadiness`, `Update`, and `Delete` chains are optional. Without update or delete chains, the framework updates or deletes all template assets. Use a readiness chain when you need to check the subscriber org for prerequisites before creating or updating the templated app. To stop the templated app from being created or updated when a readiness check fails, fail the task. The log messages explain why the process failed.

Name the files anything you like, and map each one to its correct type in `chainDefinitions`.

Reference your chain files in [`template-info.json`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-info.md):

```json
"chainDefinitions": [
  {
    "type": "OrgReadiness",
    "file": "readiness-chain.json"
  },
  {
    "type": "Create",
    "file": "create-chain.json"
  },
  {
    "type": "Update",
    "file": "update-chain.json"
  },
  {
    "type": "Delete",
    "file": "delete-chain.json"
  }
]
```

You can create custom installations for your template by specifying custom layout, variables, and preview images per chain instead of relying on top-level template defaults. Define `layout`, `variableDefinition`, or `previewImages` attributes at the chain level:

```json
"chainDefinitions": [
  {
    "type": "Create",
    "file": "create-custom-chain.json", 
    "layout": "create-custom-layout.json",
    "variableDefinition": "create-custom-variables.json",
    "previewImages": [
      {
        "name": "create_custom_preview",
        "file": "images/preview1.png"
      }
    ]
  }
]
```

Update chain files can be defined for standard upgrades, feature additions, or bug fixes. Use `chainSubtype` to tell Template Builder which type it is, so it displays the appropriate icon and context: 

```json
"chainDefinitions": [
  {
    "type": "Update",
    "file": "update-new-feature-chain.json",
    "chainSubType": "FeatureAddition"
  }
]
```

The valid `chainSubType` values are `Upgrade`, `FeatureAddition`, and `BugFix`.

## Chain File Structure

Chain files contain the chain metadata and the definition of one or more nodes. 

Each node definition has required `graphNodeType`, `parameters`, and `sources` attributes, and an optional `runAs` attribute. A root node has an empty `sources` array. Every other node lists at least one node it depends on, and any node in the chain can be a source. 

Each `chain.json` file has these attributes:

| Attribute | Path | Type | Required | Description |
|-----------|------|------|----------|-------------|
| `name` | _(top-level)_ | String | Yes | A unique name for the chain. |
| `label` | _(top-level)_ | String | No | A label for the chain. |
| `dominoVariant` | _(top-level)_ | String | Yes | The framework variant for the chain. For all chain files, this value must be `sfdc_internal__UnifiedAnalyticsDominoVariant`. |
| `parameters` | _(top-level)_ | Object | Yes | A collection of parameters for the chain. This is a placeholder for allowing chain-level payload attributes. |
| `definition` | _(top-level)_ | Object | Yes | The definition of ordered nodes for the chain. |
| `nodes` | `definition` | Object | Yes | A collection of one or more named nodes for the chain to run. |
| `<node_name>` | `definition.nodes` | Object | Yes | A unique key for the node object. Child nodes use this key in their `sources` attribute. |
| `graphNodeType` | `definition.nodes.<node_name>` | Object | Yes | The graph node type metadata. |
| `name` | `definition.nodes.<node_name>.graphNodeType` | String | Yes | The node type name. See [Graph Node Types](#graph-node-types) for valid values.  |
| `label` | `definition.nodes.<node_name>.graphNodeType` | String | No | A label for the graph node type. |
| `parameters` | `definition.nodes.<node_name>` | Object | Yes | A collection of parameters for the node type. See each node type reference for the specific parameters. |
| `sources` | `definition.nodes.<node_name>` | Array | Yes | The parent sources for this node, if any. For a root node with no dependencies, use an empty array, `[]`. For a child node, the array must list the `<node_name>` of each node that the child node depends on. |
| `runAs` | `definition.nodes.<node_name>` | String | No | The user permissions for running the node. Valid values are `CurrentUser` and `AutoProc`. For most nodes, use `CurrentUser`, which runs the node as the user installing the app. For the `ContentAssetUpsert` node type, use `AutoProc`, which runs as a system user. Delete chains require `CurrentUser`. See [Best Practices](#best-practices-and-security-review-requirements). The default value is `AutoProc`. |

When node parameters include `file` attributes, the file paths resolve from the root of the template bundle. This sample bundle contains the files that the chain examples use:

```text
mytemplate/
├── template-info.json
├── create-chain.json
├── readiness-chain.json
├── csvs/
|   └── customers-100.csv
├── sms/
|   └── mySemanticModel.json
├── visualizations/
|   └── myVisualization.json
└── workspaces/
    └── myWorkspace.json
```

## Chain File Examples

These example chain files show a simple one-node chain, a chain with ordered dependencies, and a readiness chain. 

### Simple Chain Example
This example shows a chain file that uses one node to upload a CSV file. No other nodes are present in the chain.

```json
{
  "name": "create_app_with_csv",
  "label": "Create app with a CSV Upload",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "update_csv": {
        "graphNodeType": {
          "name": "CSVUpsert",
          "label": "Upload the customers CSV"
        },
        "parameters": {
          "name": "CustomersCSV",
          "file": "csvs/customers-100.csv"
        },
        "sources": [],
        "runAs": "CurrentUser"
      }
    }
  }
}
```

### Chain Ordering Example
This example shows a chain file that uses `sources` dependencies to run multiple nodes in order. First, it creates a workspace, then a semantic model for the workspace, and then a visualization that uses the semantic model as a data source. The order matters. For example, don't create a visualization before its supporting semantic model exists. The `chain.json` file encodes the sequencing explicitly.

Asset names use app context references, `${App.<AssetType>.<name>.Name}`, so they're unique to each installed app.

**note:** When `WorkspaceUpsert` creates a workspace, it can name the assets that the workspace contains, such as a semantic model.


```json
{
  "name": "create_app",
  "label": "Create app with a workspace, semantic model, and visualization",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "upsert_workspace": {
        "graphNodeType": {
          "name": "WorkspaceUpsert",
          "label": "Create the workspace with a reference to the semantic model"
        },
        "parameters": {
          "name": "${App.Workspaces.MyWorkspace.Name}",
          "label": "My Workspace",
          "file": "workspaces/myWorkspace.json",
          "assets": [
            {
              "name": "${App.SemanticModels.MySemanticModel.Name}",
              "assetType": "SemanticModel",
              "usageType": "Referenced"
            }
          ]
        },
        "sources": [],
        "runAs": "CurrentUser"
      },
      "upsert_sm": {
        "graphNodeType": {
          "name": "SemanticModelUpsert",
          "label": "Create the semantic model"
        },
        "parameters": {
          "name": "${App.SemanticModels.MySemanticModel.Name}",
          "label": "My Semantic Model",
          "file": "sms/mySemanticModel.json",
          "capabilities": {
            "editLocked": "true"
          }
        },
        "sources": [ "upsert_workspace" ],
        "runAs": "CurrentUser"
      },
      "upsert_visualization": {
        "graphNodeType": {
          "name": "VisualizationUpsert",
          "label": "Create the visualization"
        },
        "parameters": {
          "name": "${App.Visualizations.MyVisualization.Name}",
          "label": "My Visualization",
          "file": "visualizations/myVisualization.json",
          "capabilities": {
            "editLocked": "true"
          }
        },
        "sources": [ "upsert_sm" ],
        "runAs": "CurrentUser"
      }
    }
  }
}
```

### Readiness Chain Example
This example shows a readiness chain that performs four tasks:
1. `readiness_check1` verifies that the required org preferences are present
2. `template_requirement` verifies that those preferences have the expected values
3. `readiness_check2` counts the rows in a Data 360 object
4. `template_requirement2` verifies that the row count is greater than 0

The `readiness_check2` node sets `valueOnError` to -1. If the count fails, the node returns `WARN_AND_CONTINUE`, and `template_requirement2` then fails the chain with a clear message.

```json
{
  "name": "perform_readiness_checks",
  "label": "Performs Readiness Checks",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "readiness_check1": {
        "graphNodeType": {
          "name": "OrgPreferenceReadiness",
          "label": "Verify that org preferences exist"
        },
        "parameters": {
          "name": "OrgPrefCheck",
          "preferenceNames": ["${Variables.preferenceToCheck1}", "${Variables.preferenceToCheck2}"]
        },
        "sources": [],
        "runAs": "CurrentUser"
      },
      "template_requirement": {
        "graphNodeType": {
          "name": "TemplateRequirementEvaluation",
          "label": "Verify the org preferences have the expected values"
        },
        "parameters": {
          "condition": "${Readiness['OrgPrefCheck'][Variables.preferenceToCheck1]}",
          "expression": "${Readiness['OrgPrefCheck'][Variables.preferenceToCheck2] == Variables.expectedValue}",
          "successMessage": "Congratulations! The expected org preference [${Variables.preferenceToCheck2}] value matches!",
          "failMessage": "Expected preference [${Variables.preferenceToCheck2}] value does not match. Expected: ${Variables.expectedValue}, Actual: ${Readiness['OrgPrefCheck'][Variables.preferenceToCheck2]}"
        },
        "sources": ["readiness_check1"],
        "runAs": "CurrentUser"
      },
      "readiness_check2": {
        "graphNodeType": {
          "name": "DataCloudRowCountReadiness",
          "label": "Verify there is an Id row in the Data 360 object"
        },
        "parameters": {
          "name": "IdFieldRowCountCheck",
          "object": "${Variables.dataCloudObject}",
          "filters": [
            {
              "field": "Id__c",
              "operator": "NotEqual",
              "value": ""
            }
          ],
          "valueOnError": -1
        },
        "sources": ["template_requirement"],
        "runAs": "CurrentUser"
      },
      "template_requirement2": {
        "graphNodeType": {
          "name": "TemplateRequirementEvaluation",
          "label": "Verify the ID row count is greater than 0"
        },
        "parameters": {
          "expression": "${Readiness.IdFieldRowCountCheck > 0}",
          "successMessage": "Congratulations! The expected Data 360 object has data!",
          "failMessage": "Expected Data 360 object doesn't have data."
        },
        "sources": ["readiness_check2"],
        "runAs": "CurrentUser"
      }
    }
  }
}
```

## Graph Node Types

Graph node types are the tasks you want your chain to run. Tasks include creating, updating, and deleting assets, and running readiness checks. Each supported graph node type has specific parameters. For parameters and example code, see the reference for each graph node type.

| Name | Chain Type | Description |
|-----------|------|-------------|
| [`AddExistingAssetToWorkspace`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/AddExistingAssetToWorkspace.md) | Create, Update | Adds an existing asset to an existing Tableau Next workspace. |
| [`AddToExistingWorkspace`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/AddToExistingWorkspace.md) | Create, Update | Adds a list of assets to an existing Tableau Next workspace. |
| [`AppCountReadiness`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/AppCountReadiness.md) | Readiness | Returns a count of apps installed from this template in the subscriber org. |
| [`BaseTemplateInstalledReadiness`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/BaseTemplateInstalledReadiness.md) | Readiness | Validates whether a specific base template is installed in the subscriber org. |
| [`BulkDeleteAssets`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/BulkDeleteAssets.md) | Delete | Specifies the assets to delete when the app is deleted. |
| [`ContentAssetUpsert`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/ContentAssetUpsert.md) | Create, Update | Creates scoped `ContentAssets` for reference in other templated assets, such as dashboards. |
| [`CSVUpsert`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/CSVUpsert.md) | Create, Update | Uploads a CSV file used by data streams to produce data lake objects. |
| [`CustomFieldCreate`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/CustomFieldCreate.md) | Create, Update | Creates a custom field for a Salesforce object. |
| [`DashboardDelete`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/DashboardDelete.md) | Delete | Deletes all Tableau Next dashboards or specific dashboards in a templated app. |
| [`DashboardUpsert`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/DashboardUpsert.md) | Create, Update | Creates or updates a Tableau Next dashboard for a templated app. |
| [`DataCloudRowCountReadiness`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/DataCloudRowCountReadiness.md) | Readiness | Counts the number of rows that a specific Data 360 object has in the subscriber org. |
| [`DataKitInstall`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/DataKitInstall.md) | Create, Update | Installs a data kit in a target data space. |
| [`DataKitInstalledReadiness`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/DataKitInstalledReadiness.md) | Readiness | Validates whether a data kit is installed in a target data space. |
| [`Dataspace`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/Dataspace.md) | Create, Update | Retrieves a Data 360 data space to use as an app context token for assets that reference a data space. |
| [`ExtendsBaseSdmReadiness`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/ExtendsBaseSdmReadiness.md) | Readiness | Validates whether a specific semantic model extends a base template's semantic model. |
| [`FlowDefinitionUpsert`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/FlowDefinitionUpsert.md) | Create, Update | Creates or updates a Salesforce Flow. |
| [`MetricUpsert`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/MetricUpsert.md) | Create, Update | Creates or updates a Tableau Next metric for a templated app. |
| [`OrgPreferenceReadiness`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/OrgPreferenceReadiness.md) | Readiness | Validates that the subscriber org has the correct preferences. |
| [`ReadinessChainRun`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/ReadinessChainRun.md) | Readiness | Runs a readiness chain based on one or more conditions. |
| [`SemanticDataModelReadiness`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/SemanticDataModelReadiness.md) | Readiness | Validates that the data model objects referenced in a semantic model exist and have correct field mappings. |
| [`SemanticModelUpsert`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/SemanticModelUpsert.md) | Create, Update | Creates or updates a semantic model for a templated app. |
| [`TemplatedDirectRest`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/TemplatedDirectRest.md) | Create, Update | Calls Connect REST APIs directly and save the result in the app context. |
| [`TemplateRequirementEvaluation`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/TemplateRequirementEvaluation.md) | Readiness | Evaluates template requirements in the subscriber org before a templated app is created. |
| [`VisualizationDelete`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/VisualizationDelete.md) | Delete | Deletes all Tableau Next visualizations or specific visualizations in a templated app. |
| [`VisualizationUpsert`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/VisualizationUpsert.md) | Create, Update | Creates or updates a Tableau Next visualization for a templated app. |
| [`WorkspaceUpsert`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/graphNodeTypes/WorkspaceUpsert.md) | Create, Update | Creates or updates a Tableau Next workspace for a templated app. |

## Handle Task Failures

Depending on the node type, a failed task either stops the chain or logs a warning and lets the chain continue. Each node type reference lists its failure type. 

If the chain fails, the app installation stops and the failure appears in the App Install logs. For more information, see [Track Installations and Refreshes from the Monitor Tab](https://help.salesforce.com/s/articleView?id=analytics.tua_monitor_installed_apps.htm).

| Node Status Type | Description |
|-----------|-------------|
| `COMPLETE` | The node completed and the chain continues. |
| `SKIPPED` | The node was skipped and the chain continues. |
| `FAIL_TERMINAL` | The chain stops, and downstream nodes don't run. |
| `WARN_AND_CONTINUE` | The chain continues. If the node defines `valueOnError`, that value is written to the app context for downstream nodes. |

## Best Practices and Security Review Requirements

Follow these practices so that your template installs safely and passes security review.

### Best Practices

- Use `${App.<AssetType>.<name>.Name}`, `${App.Dataspace.Name}`, or `${Variables.x}` for node parameters instead of hardcoded org-specific IDs and names.
- Never hardcode asset names, such as `"name": "BumpChart"`, in chains. Asset names resolve globally within the workspace and aren't scoped to your template. A name collision can let your template overwrite or delete another installed template's assets. Qualify names with the app ID or your namespace.

### Security Review Requirements

- Using `runAs: "AutoProc"` on any node in a `delete-chain.json` is an automatic fail because it grants irreversible, system-level deletion power that isn't scoped to what the installing user owns. Always set `runAs: "CurrentUser"` in all nodes in delete chains. If you omit `runAs`, the node runs as `AutoProc`, which fails security review in delete chains.
- Using `FlowDefinitionUpsert` nodes triggers a mandatory manual security review. A packaged Flow can call Apex outside your namespace, perform CRM DML, or make callouts, all fully under your control as the template developer. If you include a Flow, be ready to document everything it does.
- Using `TemplateDirectRest` nodes with any `${Variables.*}` reference in the URL, endpoint, or host is an automatic fail because it's a server-side request forgery (SSRF) risk. Disclose any hardcoded URLs in your template submission so that the reviewer can confirm that you own the domain.

## See Also

- [Get Started with the App Template Framework](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-get-started.md)
- [Template Chains and Rules in Template Builder](https://help.salesforce.com/s/articleView?id=analytics.tua_build_app_template_visualizer.htm)
- [Work with App Template Framework Rules](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-rules-overview.md)
