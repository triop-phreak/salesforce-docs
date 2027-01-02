---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61bbcdf8154a7f7eb40ecdf77a6f86b1c0520261ba60fdac5a3d13d5cd0708b3
title: updateContent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/wire-adapters/reference-wire-adapters-editor-update-content.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-wire-adapters-editor-update-content.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1ac587e3cb0979fc7e98ee2cd38817c678337d17a345086b884652c4d9b34ff
products:
  - Salesforce Platform
---
# `updateContent`

Updates the `title` and `contentBody` of the content item in the content editor of an enhanced CMS workspace. Updates are persisted when the user clicks Save in the content editor.

You can use `this.context.data.schema.schema.properties` to return the list of `contentBody` property fields for the content type.

## Syntax

```javascript
import { LightningElement, wire } from 'lwc';
import { updateContent }  from experience/cmsEditorApi;
class Example extends LightningElement{
  // change the content in the editor
  updateContent({
    "title": "new title",
    "contentBody: {
      "name": "New name",
      "description": "New description",
      "excerpt": "new-excerpt"
    }
  }).then(() => {
      //handle success
  })
}
```

## Parameters

| Parameter Name | Type   | Description                                                                                                                                                                                                                                        | Required?                                  |
| -------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| `contentBody`  | Object | The JSON representation of the content body, which varies depending on the content type. See [JSON File Format for Content in Salesforce CMS](https://help.salesforce.com/s/articleView?id=xcloud.cms_import_content_json.htm) in Salesforce Help. | ![Yes](https://developer.salesforce.com/media/checkmark.png) |
| `title`        | String | The new title of the content item in the editor.                                                                                                                                                                                                   | ![Yes](https://developer.salesforce.com/media/checkmark.png) |

## Returns

- A Promise object that resolves when the `updateContent` response is returned.
- `error`—A validation error for invalid fields.
