---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61064f717d12dc1f77f2846e23980f7b59f154971a26392350f6f441ca40ae4c
title: Base64Encode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformUtilityBase64Encode.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformUtilityBase64Encode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a87c7f9f96d88546264f5d0ab5072abc41a18f63dfc851f05604a97a34974e4
products:
  - Marketing Cloud Engagement
---
# Base64Encode

Performs Base64 encoding on a string.

## Syntax

`Platform.Function.Base64Encode(1, 2)`

## Function Properties

| Ordinal | Type   | Description                                                                                                                                                            |
| ------- | ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1**   | String | Required. The string to encode.                                                                                                                                        |
| **2**   | String | The character set to use when encoding the string in ordinal 1. Possible values: <ul><li>`ascii`</li><li>`iso-8859-1`</li><li>`utf-8`</li><li>`windows-1252`</li></ul> |

## Example

```js
<script runat="server">
  var normalStr =
  Platform.Function.Lookup("ForBase64Info","ReceiptData","ReceiptKey","stringValue"); var encodedStr
  = Platform.Function.Base64Encode(normalStr);
</script>
```

## See Also

- [Base64Decode()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesBase64Decode.md)
