---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 286ff854a219f69ed7874544b97514969dd3d93401d9beb54b062c713ceb3337
title: CRM Analytics Template SDK Aura Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_sdk/guides/bi-sdk-template.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-sdk/guide/bi-sdk-template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b28012ff269c6f5ea87b189783c172b94de533a06db804029638e1846ac6f2f3
products:
  - CRM Analytics
---

# CRM Analytics Template SDK Aura Component

Discover CRM Analytics templates and apps created from them. Create, update, and delete CRM Analytics apps created from templates.

## Call the SDK

To call the SDK, declare the `wave:sdk` component in your component or app.

`<wave:sdk aura:id="sdk"/>`

Use `sdk.invokeMethod` to specify the method and any parameters.

`sdk.invokeMethod(context, methodName, methodParameters, callback)`

For example, here’s a call that uses `listFolders` as _methodName_.

```apex
var context = {};
var methodName = 'listFolders';
var methodParameters = {
    'templateSourceId' : templateSourceId,
    'pageSize' : pageSize,
    'q' : q,
    'sort' : sort,
    'scope' : scope,
    'page' : page,
    'isPinned' : isPinned,
    'mobileOnly' : false
};

sdk.invokeMethod(context, methodName, methodParameters,
                 $A.getCallback(function (err, data) {
    if (err !== null) {
        //DO THIS IF THE METHOD FAILS
        console.error("SDK error", err);
    } else {
        //DO THIS IF THE METHOD SUCCEEDS
        component.set('v.folders', data.folders);
    }
}))
```

Each method has its own set of parameters (_methodParameters_)—except listTemplates, which doesn’t need any.

## Methods and Parameters

### listTemplates

Retrieves a list of all templates that the user has access to. Has no parameters.

### getTemplate

Retrieves information for the specified template.

| Parameter Name | Description         | Required | Type                                                                                 |
| -------------- | ------------------- | -------- | ------------------------------------------------------------------------------------ |
| `templateId`   | ID of the template. | TRUE     | String, in either the internal `'sfdc_internal__'` or base platform object ID format |

### getTemplateConfig

Retrieves variable and UI information for the template.

| Parameter Name | Description         | Required | Type                                                                                 |
| -------------- | ------------------- | -------- | ------------------------------------------------------------------------------------ |
| `templateId`   | ID of the template. | TRUE     | String, in either the internal `'sfdc_internal__'` or base platform object ID format |

### validateWaveTemplate

Runs validation on a CRM Analytics template to check for org readiness.

| Parameter Name    | Description                             | Required | Type                                                                                                          |
| ----------------- | --------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------- |
| `templateId`      | ID of the template.                     | TRUE     | String, in either the internal `'sfdc_internal__'` or base platform object ID format                          |
| `validationInput` | The input to use during the validation. | TRUE     | A map of template variable values to validate the template with. These values override any template defaults. |

### createFolder

Creates a folder from the specified template. Not used for apps that aren’t created from templates.

| Parameter Name     | Description                                       | Required | Type                                                                                                                                                                                                                                                                              |
| ------------------ | ------------------------------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`             | Developer name of the folder.                     | TRUE     | String                                                                                                                                                                                                                                                                            |
| `label`            | Display label of the folder.                      | TRUE     | String                                                                                                                                                                                                                                                                            |
| `description`      | Description of the folder.                        | FALSE    | String                                                                                                                                                                                                                                                                            |
| `dynamicOptions`   | Map of configuration options for folder creation. | FALSE    | Object; map of name-value pairs, such as `{'runtimeLogEntryLevel' : 'Warning'}`. For supported names and values, see [Template Options Input](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_requests_template_options_input.htm). |
| `templateSourceId` | ID of the template used to create the folder.     | TRUE     | String, in either the internal `'sfdc_internal__'` or base platform object ID format                                                                                                                                                                                              |
| `templateValues`   | Variable values for the template.                 | FALSE    | Object; map of name-value pairs, such as `{'Can_Continue' : true}`                                                                                                                                                                                                                |

### listFolders

Retrieves a list of folders that the user has access to. Can be filtered by specifying parameters.

| Parameter Name     | Description                                                       | Required | Type                                                                                 |
| ------------------ | ----------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------ |
| `templateSourceId` | Limit the results to folders created from the specified template. | FALSE    | String, in either the internal `'sfdc_internal__'` or base platform object ID format |
| `pageSize`         | Limit the results by page.                                        | FALSE    | Number                                                                               |
| `q`                | Limit the results by query string.                                | FALSE    | String                                                                               |
| `sort`             | Sort the results alphabetically or by most recently used.         | FALSE    | Enum: `'alpha'` or `'mru'`                                                           |
| `scope`            | Return only folders within the specified scope.                   | FALSE    | Enum: `'createdByMe'` or `'sharedWithMe'`                                            |
| `page`             | Return the specified page of results.                             | FALSE    | Number                                                                               |
| `isPinned`         | Limit the results to pinned or unpinned folders.                  | FALSE    | Boolean                                                                              |
| `mobileOnly`       | Limit the results to mobileOnly folders.                          | FALSE    | Boolean                                                                              |

### updateFolder

Updates a folder’s metadata. Can cancel an in-progress app.

| Parameter Name      | Description                                         | Required | Type                                  |
| ------------------- | --------------------------------------------------- | -------- | ------------------------------------- |
| `folderId`          | ID of the folder.                                   | TRUE     | String                                |
| `label`             | New display label for the folder.                   | FALSE    | String                                |
| `description`       | New description for the folder.                     | FALSE    | String                                |
| `applicationStatus` | When specified, cancels an app that is in progress. | FALSE    | `'cancelledstatus'` is the only value |

### upgradeFolder

Resets or upgrades the specified folder. If the version of the template matches the version used to create the app, resets the app using the template. If the versions don’t match, upgrades the app using the new template version. Can specify dynamic options or template values that differ from the values used when the app was originally created.

| Parameter Name   | Description                                      | Required | Type                                                                                                                                                                                                                                                                              |
| ---------------- | ------------------------------------------------ | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dynamicOptions` | Map of configuration options for folder upgrade. | FALSE    | Object; map of name-value pairs, such as `{'runtimeLogEntryLevel' : 'Warning'}`. For supported names and values, see [Template Options Input](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest.meta/bi_dev_guide_rest/bi_requests_template_options_input.htm). |
| `folderId`       | ID of the folder.                                | TRUE     | String                                                                                                                                                                                                                                                                            |
| `templateValues` | Variable values for the template.                | FALSE    | Object; map of name-value pairs, such as `{'Can_Continue' : true}`                                                                                                                                                                                                                |

### deleteFolder

Deletes the specified folder.

| Parameter Name | Description       | Required | Type   |
| -------------- | ----------------- | -------- | ------ |
| `folderId`     | ID of the folder. | TRUE     | String |
