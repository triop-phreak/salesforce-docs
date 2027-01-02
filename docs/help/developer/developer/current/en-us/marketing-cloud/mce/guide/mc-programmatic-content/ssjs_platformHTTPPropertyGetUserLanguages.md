---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc16d9c9336d32aeb94595a3da7259d0fb56e24bb156e98245e4ac00b25c3fbe
title: GetUserLanguages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_platformHTTPPropertyGetUserLanguages.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformHTTPPropertyGetUserLanguages.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd06f621b1c43cf52893081a0de3d68339828505af414e4570f94a0e65ac46db
products:
  - Marketing Cloud Engagement
---
# GetUserLanguages

Returns a string array of language locale codes for the user’s browser. You can use this information to send language- and country-appropriate to a microsite.

**note:** This function doesn’t work with CloudPages. To retrieve language information for CloudPages, use the [Platform.Request.GetRequestHeader()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformHTTPPropertyGetRequestHeader.md) function to retrieve the `Accept-Language` header.

## Syntax

`Platform.Request.GetUserLanguages()`

## Usage

To execute this function, call it without any parameters.


```javascript
<script runat="server">
  var langs = Platform.Request.GetUserLanguages(); 
  
  var defaultLangs = langs[0];
</script>
```

The code example returns a locale code derived from the user’s browser headers.

```
en-US
```

## See Also

- [Platform.Request.GetRequestHeader()](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_platformHTTPPropertyGetRequestHeader.md)
