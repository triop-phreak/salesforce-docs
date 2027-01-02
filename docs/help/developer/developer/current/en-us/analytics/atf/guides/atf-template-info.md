---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e3f5304db3917758ab8fe9e0de0ff8058052d8d96b54610363ae61dc28aac94
title: Understanding template-info.json
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/atf-template-info.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be6bd955afdfa3814df65321f41cc3a88203be8a794bb412695a05c77b9f55a0
products:
  - CRM Analytics
---
# Understanding `template-info.json`

`template-info.json` contains the template metadata that drives app creation. Use it to specify which assets belong to the template, what configuration options to show users, and the framework builds the app from those options. The metadata includes execution chains, rules, variables, UI layouts, icons, and tags.

When you generate a template from a source app or asset, the `template-info.json` file is part of the generation. Update it as you add customizations to your template.

This metadata doesn't reference app asset JSON files, such as workspaces, dashboards, semantic models, and CSVs. The app template framework knows how to find the asset JSON files in the template bundle. Chains and rules determine which assets to install or update when a user creates an app from the template.

The `template-info.json` file has multiple parts.

## Template Info File Structure

Each `template-info.json` file has these top-level attributes:

| Attribute | Type | Required | Description |
|-----------|------|----------|-------------|
| `label` | String | Yes | The user’s name for the template. This label shows in AgentExchange listings, the Tableau Next Marketplace in the subscriber org, and in template lists. |
| `name` | String | Yes | The unique developer ID for the template. Changing the name generates a new template. |
| `description` | String | Yes | The description of the template. The template picker shows this text. |
| `assetVersion` | Number | Yes | The Salesforce API version for the template assets. The version is set at the time of creation, generating a snapshot of the asset JSON files. For more information, see [Update an Existing Template](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-update-template.md). |
| `templateType` | String | Yes | The type of template. Valid values are `App` (default) or `Component`. |
| `templateSubtype` | String | No | The subtype of the template. Valid values for `App` templates are `Tableau`, `DataCloud`, `AgentforceAnalytics`, `Flow`, and `Dashboard`. Valid values for `Component` templates are `Visualization`, `SemanticModel`, `Metric`, and `Extension`. |
| `templateStatus` | String | No | The status of the template. Valid values are `Published` (default) or `Draft`. |
| `variableDefinition` | String | No | The name of the variable definition file for the template. |
| `layoutDefinition` | String | No | The name of the layout definition file for the template. |
| `releaseInfo` | Object | No | The container for release information for the template. When present, users can reconfigure or upgrade a templated app. |
| `releaseInfo.templateVersion` | String | No | The template version. This value is a string validated as `#.#`.|
| `releaseInfo.notesFile` | String | No | The name of the release notes file. This file must be a simple HTML. |
| `maxAppCount` | Number | No | The maximum number of apps that can be created from this template in a subscriber org. |
| `configurationModifier` | String | No | The name of the Apex class that implements `TemplateConfigurationModifier` for this template. For more information, see [Apex Template Configuration Modifiers](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-apex.md) |
| `icons` | Object | Yes | The container for template icons. |
| `icons.templateBadge` | Object | No | The container for the template badge, a small icon that shows in the template details window. |
| `icons.templateBadge.name` | String | Yes | The name of the template badge icon. Don’t use a file extension with the `name` attribute, for example `"learn"`, not `"learn.png"`. |
| `icons.templateBadge.file` | String | Yes | The image file for the template badge icon. |
| `icons.appBadge` | Object | No | The icon for the app after creation. |
| `icons.appBadge.name` | String | Yes | The name of the app badge icon. Don’t use a file extension with the `name` attribute, for example `"learn"`, not `"learn.png"`. |
| `icons.appBadge.file` | String | Yes | The image file for the app badge icon. |
| `icons.templatePreviews` | Array | No | An array of preview images shown in the template details window during the app creation process. Supports multiple images. |
| `icons.templatePreviews.name` | String | Yes | The name of a template preview image. Don’t use a file extension with the `name` attribute, for example `"preview_education"`, not `"preview_education.png"`. |
| `icons.templatePreviews.file` | String | Yes | The image file for a template preview. |
| `icons.layoutImages` | Array | No | An array of layout images used in the template configuration wizard. |
| `icons.layoutImages.name` | String | Yes | The name of a layout image.  |
| `icons.layoutImages.file` | String | Yes | The image file for a layout image. |
| `tags` | Object | No | Tags to use in template search and that appear on the template details page. Tags are an array of strings grouped by name, like `industries`. |
| `rules` | Array | Yes | An array of rules files to define the transformation logic for the framework. The rules adapt the app assets for each subscriber org and tokenize hard-coded source app values. For more information, see [Work with App Template Framework Rules](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-rules-overview.md) |
| `rules.type` | String | Yes | The type of rules file. Valid values are `AppToTemplate` and `TemplateToApp`. |
| `rules.file` | String | Yes | The rules file. |
| `chainDefinitions` | Array | Yes | An array of chains to define how the template creates and updates apps. Every template must have one `Create` chain type. Chains can optionally override the top-level `layout`, `variableDefinition`, and `previewImages` values to provide custom installations. For more information on chains, see [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-chains-overview.md) |
| `chainDefinitions.type` | String | Yes | The type of chain file. Valid values are `Create`, `Update`, `Delete`, and `OrgReadiness`. |
| `chainDefinitions.file` | String | Yes | The chain file. |
| `chainDefinitions.chainSubtype` | String | No | An optional subtype for `Update` chains. Valid values are `Upgrade`, `FeatureAddition`, or `BugFix`. This value shows a badge for the chain in the template UI. |
| `chainDefinitions.layout` | String | No | The name of the custom layout file for this chain. |
| `chainDefinitions.variableDefinition` | String | No | The name of the custom variables file for this chain. |
| `chainDefinitions.previewImages` | Array | No | An array of preview images specific to this chain. |
| `chainDefinitions.previewImages.name` | String | Yes | The name of the preview image. |
| `chainDefinitions.previewImages.file` | String | Yes | The image file for the preview image. |

**note:** All the image names in the `icons` attributes must be unique. Layout items, such as background or panel items, can reference any of the image files.


## Template Metadata Example

The template metadata includes the name, description, icons, tags, and custom attributes. Here's a complete `template-info.json` example for a template that creates an Analytics training app. 

```json
{
  "label": "Analytics Training Materials",
  "name": "analyticsEducation",
  "description": "An example template to generate datasets, dashboards and lenses for the Analytics introduction course.",
  "assetVersion": 68,
  "templateType": "App",
  "templateSubType": "Tableau",
  "templateStatus": "Published",
  "maxAppCount": 5,
  "icons": {
     "templateBadge": {
         "name": "trainingTemplateBadge",
         "file": "images/templateBadge1.png"
     },
     "appBadge": {
          "name": "trainingAppBadge", 
          "file": "images/appBadge1.png"
     },
     "templatePreviews" : [
          {
             "name": "preview_education",
             "file": "images/preview1.png"
          },
          {
             "name": "preview_training",
             "file": "images/preview2.png"
          }
     ],
     "layoutImages": [
          {
             "name": "background",
             "file": "images/background.png"
          },
          {
             "name": "panel_item",
             "file": "images/panel_item.png"
          }
     ]
  },
  "variableDefinition": "variables.json",
  "layoutDefinition": "layout.json",
  "releaseInfo": {
    "templateVersion": "1.0",
    "notesFile": "releasenotes.html"
  },
 "tags": {
    "industries": [
      "Marketing",
      "commerce"
    ]
  },
  "rules": [
    { 
      "type": "TemplateToApp", 
      "file": "template-to-app-rules.json"
    }
  ],
  "chainDefinitions": [
    {
      "type": "Create",
      "file": "create-chain.json"
    },
    {
      "type": "Create",
      "file": "create-custom-chain.json", 
      "layout": "create-custom-layout.json",
      "variableDefinition": "create-custom-variables.json"
    },
    {
      "type": "Update",
      "file": "update-chain.json"
    },
    {
      "type": "Update",
      "file": "update-new-feature-chain.json",
      "chainSubType": "FeatureAddition"
    }
  ]
}
```

## See Also
- [Get Started with the App Template Framework](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-get-started.md)
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-chains-overview.md)
- [Work with App Template Framework Rules](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-rules-overview.md)

