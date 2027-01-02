---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f49dd2d109e0aa3b55b09e2a43e0057dfc9a1a3d1b57942d159228db8d31d0c
title: The Template Object
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/atf/guides/atf-template-obj.md
canonical_url: https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-obj.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85eb95d9738c4bab9e8a4802931bb50dedbde632c2b697082f6200dc7f065536
products:
  - CRM Analytics
---
# The Template Object

Turning your source app into a template creates a `appFrameworkTemplateBundle` object. This object is a folder containing JSON files that define your app's assets and the instructions to create the app in a subscriber org.

The `appFrameworkTemplateBundle` contains two types of JSON files:

- Tableau Next and Data 360 app asset JSON files: JSON files that represent the assets in your app, such as dashboards, visualizations, metrics, semantic models, and calculated insights. Each app must include at least one data object, typically a CSV file. Semantic models are optional.
- Template JSON files: Definition files the framework uses for template metadata and to configure the app creation flow, such as `template-info.json`, `variables.json`, `layout.json`, `rules.json`, and `chain.json`.

This directory structure shows an example of the folders and files hierarchy for one template definition:

```text
appTemplates
  myTemplate
    template-info.json
    create-chain.json
    rules.json
    variables.json 
    layout.json
    releaseNotes.html
    csvs  
      customers-100.csv
    images
      appBadge1.png
      templateBadge1.png
    sdms
      mySemanticModel.json
    workspaces
      myWorkspace.json
    dashboards
      myDashboard.json
  
  ```

A `appFrameworkTemplateBundle` is a folder that containing JSON and other definition files for a template. This folder is packaged as the bundle and installed in the subscriber org. Each definition file represents either a resource in a template, such as semantic models, workspaces, visualizations, and dashboards, or instructions on how to create an app from the template. 

App framework template bundles must be under a top-level folder that’s named `appTemplates`. Each bundle must have its own subfolder in the `appTemplates` folder, named with the template's fully qualified API name. 
  
The bundle folder must contain a `template-info.json` file to specify template metadata and references to other definition files.

`appFrameworkTemplateBundle` objects contain two categories of files:

| Category | File Name | Description |
| -------------- | ---------------- | ----------------- |
| App asset JSON | `dashboard_name.json` | One JSON file for each dashboard in the source app, with the same name as its corresponding dashboard.  |
| App asset JSON | `workspace_name.json` | One JSON file for each workspace in the source app, with the same name as its corresponding workspace. |
| App asset JSON | `data_name.csv`| External files that populate the app data. Most templates include data, but data is optional. Apps without data can use dashboards with layout only or pull data from a query. |
| App asset JSON | `semantic_model_name.json`| One JSON file for each semantic model in the source app. Semantic model files provide internal data to populate the created app with data from the subscriber app. |
| Template JSON  | `image_name.png`  | Include if assets use images in the source app or referred to in `template-info.json` for display in configuration wizard pages, such as the template picker or template detail page. One image file for each image. Images store as Salesforce static resources at installation. If an org has a namespace, set the static resources `namespace` attribute in the `template-info.json` entry for the image.  |
| Template JSON  | `template-info.json` | Defines the template metadata referencing all elements of your template JSON files defined in this table.  |
| Template JSON  | `variables.json`  | Defines variables used by the template, including text for configuration wizard questions and answer specifications.  |
| Template JSON  | `layout.json`  | Defines the configuration wizard: the number of pages, question order, messages, and conditional visibility, like whether a page or question appears based on previous answers.  |
| Template JSON  | `chain.json`  | Defines a chain file to create, update, or delete the templated app assets in the subscriber org. Each template requires at least one chain file, `create-chain.json`. Update, delete, and readiness chains are optional.  |
| Template JSON  | `rules.json`  | Defines the rules that the template follows when creating the app, including changes made to app assets in response to user selections in answer to wizard questions. For example, if an org lacks certain data objects, a rule excludes app dashboards that reference those objects. Rules also determine how the template handles variables. For example, if the wizard asks which fields to include in filters, `rules.json` determines how that choice reflects in dashboards. Rules apply when a user creates an app from the template. Templates typically use multiple rules files, which you must order intentionally. Rules apply in the order in which you list them. Rules listed later can reference rules listed earlier, but the first rule can't reference any rules listed after it. |
| Template JSON	| `releasenotes.html`	| Defines the text describing the features and benefits of the template. Update to describe enhancements to a new template version. |

## See Also
- [Get Started with the App Template Framework](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-get-started.md)
- [Understanding `template-info.json`](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-template-info.md)
- [Orchestrate Templated App Assets with Chains](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-chains-overview.md)
- [Work with App Template Framework Rules](https://developer.salesforce.com/docs/analytics/app-template-framework/guide/atf-rules-overview.md)