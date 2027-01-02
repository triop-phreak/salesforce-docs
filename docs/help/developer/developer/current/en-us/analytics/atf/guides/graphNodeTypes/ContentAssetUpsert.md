---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 96c5a79c80c2868cb74b928db585a44b9e8dee899f809af72fd975a84fb9d00d
title: ContentAssetUpsert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/graphNodeTypes/ContentAssetUpsert.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/ContentAssetUpsert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d70d61d6077932085d7aab79b112852d3b1c0cc2ade03aa3aa53f2bf4fc7652b
products:
  - CRM Analytics
---
# ContentAssetUpsert

Use this node to install the binary files (images, etc.) for templates as `ContentAssets` during app creation. A `ContentAsset` (entity keyPrefix `03S`) is a developer-named, package-friendly handle on top of a `ContentDocument`/`ContentVersion` pair. Other templated assets, most notably dashboards, can reference the
`ContentAsset` by its template-level name and have the framework resolve it to the real, app-scoped record at runtime.

## Asset Type Name for Rules

Not supported

## Example Definition in `chain.json`

```json
{
  "name": "create_my_app",
  "label": "My App",
  "dominoVariant": "sfdc_internal__UnifiedAnalyticsDominoVariant",
  "parameters": {},
  "definition": {
    "nodes": {
      "upsert_content_asset_bird": {
        "graphNodeType": {
          "name": "ContentAssetUpsert"
        },
        "parameters": {
          "name": "bird",
          "label": "bird",
          "language": "en_US",
          "isVisibleByExternalUsers": false,
          "file": "contentassets/bird.jpeg"
        },
        "sources": [],
        "runAs": "AutoProc"
      }
    }
  }
}
```

## Parameters
| Parameter | Definition |
| --------- | ---------- |
| `name` | (Required) The template-level asset name. |
| `file` | (Required) The path to the binary file in the template bundle |
| `label`| (Optional) The display text for the `ContentAsset` and used as the `ContentVersion` `Title` value. Defaults to `name` when not provided. |
| `language` | (Optional) The language for the content. Defaults to `en_US`. |
| `isVisibleByExternalUsers` | (Optional) Indicates whether this content is visible to external users (`true`) or not (`false`). Defaults to `false`. |
| `condition` | (Optional) An EL expression, evaluated at runtime, that determines whether to upload this CSV or not. |

**note:** Set `runAs` to `AutoProc` so that the `ContentAsset` can upload to the Salesforce Platform. Unlike most node types, this node runs as a system user.

## App Context Values
Content assets created from a template get an entry in the App Context if they are successful.  These entries are keyed off of the template specific asset name and contain information about the instance that was created.

| App Context Value | Definition |
| --------- | ---------- |
| `App.ContentAssets.<templateAssetName>.Id` | The ID of the content asset. |
| `App.ContentAssets.<templateAssetName>.Name` | The developer name of the content asset. |
| `App.ContentAssets.<templateAssetName>.Label` | The label of the content asset. |

## On Failure

If this task fails, it returns a `FAIL_TERMINAL` status. The chain stops and no downstream nodes run.


## Additional Information

### App-Scoped `DeveloperName`

`ContentAsset.DeveloperName` is unique per org. To allow multiple apps installed from the same template to coexist, the task prefixes the requested template name with the owning app's developer name:

```text
task specifies: name = "bird"
app named: MyApp
stored DeveloperName: MyApp_bird
```

The unscoped name, `bird`, is used as the app context key so that other tasks in the same chain can reference the asset without knowing about the per-app prefix. The state entry's `Name` attribute holds the fully-scoped `DeveloperName`, which is what the variable substitution resolves to at install time.


### Example dashboard referencing a ContentAsset

Dashboards include images via an image widget whose `source.name` is the `ContentAsset` `DeveloperName` value. Because the `DeveloperName` is app-scoped at runtime, the dashboard JSON can't hard-code the literal name. Instead, it must use the app context for variable substitution:

```json
"widgets": {
  "image_1": {
    "type": "image",
    "name": "image_1",
    "parameters": { ... },
    "source": {
      "name": "${App.ContentAssets.bird.Name}"
    }
  }
}
```

The substitution resolves at install time to the `DeveloperName` attribute of the `ContentAsset`. 

### Chain ordering

The `DashboardUpsert`` node must depend on the `ContentAssetUpsert` node so the app context entry is populated before substitution runs:

```json
"nodes": {
  "upsert_workspace_qa": { 
    "graphNodeType": {
      "name": "WorkspaceUpsert"
    }, 
    "sources": [], 
    "runAs": "CurrentUser" 
  },
  "upsert_content_asset_bird": {
    "graphNodeType": {
      "name": "ContentAssetUpsert"
    },
    "sources": ["upsert_workspace_qa"],
    "runAs": "AutoProc"
  },
  "upsert_dashboard_New_Dashboard": {
    "graphNodeType": {
      "name": "DashboardUpsert"
    },
    "sources": ["upsert_content_asset_bird"],
    "runAs": "CurrentUser"
  }
}
```

### App delete behavior

Deleting an app removes the installed app from the framework registration but leaves the underlying
`ContentAsset`, `ContentDocument`, and `ContentVersion` in the org.

If the app is installed again, the `ContentAssetUpsert` node detects the orphan `ContentAsset` and re-links it to the new app.

**See Also**
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/atf-chains-overview.md)