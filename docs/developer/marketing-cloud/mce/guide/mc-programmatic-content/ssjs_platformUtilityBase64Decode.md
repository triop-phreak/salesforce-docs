---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd6243fe33fb70578d123bad76a8a94d3afbb86b6ec120793485809d6a3f49fb
title: Base64Decode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformUtilityBase64Decode.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformUtilityBase64Decode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7c90ac13e2dcb3a4f37edb7d3113d76af5311ee3319bd0d6d67d27835934913
products:
  - Marketing Cloud Engagement
---
# Base64Decode

Decodes a Base64-encoded string.

## Syntax

`Platform.Function.Base64Decode(1, 2)`

## Function Properties

| Ordinal | Type   | Description                                                                                                                                                            |
| ------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | String | Required. The Base64-encoded string to decode.                                                                                                                         |
| **2**   | String | The character set to use when decoding the string in ordinal 1. Possible values: <ul><li>`ascii`</li><li>`iso-8859-1`</li><li>`utf-8`</li><li>`windows-1252`</li></ul> |

## Example

```js
<script runat="server">
  var encodedStr =
  Platform.Function.Lookup("forBase64Info","ReceiptData","ReceiptKey","stringValue"); var decodedStr
  = Platform.Function.Base64Decode(encodedID);
</script>
```

## See Also

- [Base64Encode()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesBase64Encode.md)
