---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09caf6ebe8bcf20d9fbf3746bddc711f7b7b7bdd936d06e74dc282dd12cb10a9
title: GetFormField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformHTTPPropertyGetFormField.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformHTTPPropertyGetFormField.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86cdff10997e2a39da5b6866a4656ca7f718b2edb491368b623c2d140a88b602
products:
  - Marketing Cloud Engagement
---
# GetFormField

Retrieves information from specified form fields, such as data included in POST requests. If the field isn't present, the function returns `null`.

## Syntax

`Platform.Request.GetFormField(1)`

## Function Properties

| Ordinal | Type   | Description                                             |
| ------- | ------ | ------------------------------------------------------- |
| **1**   | String | Required. The name of the field for the specified data. |

## Example

This example gets the value of the form field named `fieldName`.

```js
<script runat="server">var formField = Platform.Request.GetFormField('fieldName');</script>
```
