---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cae1f6f2eb8431e868af465cc13df3fe05fda4db2eddfa94cf675c68edcb4f3e
title: GetPostData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformHTTPPropertyGetPostData.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformHTTPPropertyGetPostData.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e79699ed5c762c4afc2d2ab45a17496e211a8399514e73e4e27d9ea55e1e85a
products:
  - Marketing Cloud Engagement
---
# GetPostData

Returns the data from the POST payload sent to the requested resource as a string. A common use case is processing JSON payloads supplied to a page. For accessing data sent via a form POST request, use [Platform.Request.GetFormField()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformHTTPPropertyGetFormField.md).

## Syntax

`Platform.Request.GetPostData(1)`

## Function Properties

| Ordinal | Type   | Description                                                         |
| ------- | ------ | ------------------------------------------------------------------- |
| **1**   | String | The character encoding format. The default value is `windows-1252`. |

## Examples

These examples assign the JSON data posted to the page to the `json` variable and convert the data to a JS object.

### Default Encoding

If you don't specify a character encoding system, the function uses the default encoding value (Windows-1252).

```js
<script runat="server" language="JavaScript">
  // load data in as a string var jsonpost = Platform.Request.GetPostData(); // convert the string
  to an object var json = Platform.Function.ParseJSON(jsonpost);
</script>
```

### UTF-8 Character Encoding

To use a different character encoding, such as UTF-8, specify the encoding type as a parameter.

```js
<script runat="server" language="JavaScript">
  var jsonpost = Platform.Request.GetPostData('utf-8'); var json =
  Platform.Function.ParseJSON(jsonpost);
</script>
```

## See Also

- [Platform.Request.GetFormField()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformHTTPPropertyGetFormField.md)
