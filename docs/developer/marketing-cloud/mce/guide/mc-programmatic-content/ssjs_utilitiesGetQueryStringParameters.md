---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 436118897a11d0fa4cc363c6801cd3a6cebd16cb4a4b6f85fcc6ef7cb7e3e72e
title: GetQueryStringParameter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_utilitiesGetQueryStringParameters.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesGetQueryStringParameters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03ad20608e67d638dbd1afdca46110ef07e403255b4398a2fa7b3bc9c2b6c963
products:
  - Marketing Cloud Engagement
---
# GetQueryStringParameter

Retrieves the value of a query string parameter from the URL of a landing page or CloudPages page. If the parameter isn't present, the function returns `null`.

## Syntax

`GetQueryStringParameter(1)`

## Function Properties

| Ordinal | Type   | Description                                                                                         |
| ------- | ------ | --------------------------------------------------------------------------------------------------- |
| `1`     | String | Required. The key name of a query string parameter in the URL of a landing page or CloudPages page. |

## Example

This code example retrieves the value of the `firstName` query string parameter in the URL.

```js
<script runat="server">
  Platform.Load("Core", "1");

  var custName = Request.GetQueryStringParameter("firstName");

  // Assign a fallback value if the firstName query parameter isn't defined or
  // is an empty string.
  if (!result) {
    custName = "friend";
  }
</script>

<p>Hello <ctrl:var name="custName" />!</p>
```

For example, assume that a user visits a page with the URL `https://www.example.com/welcome.htm?firstName=Martina`.

In this case, because the `firstName` query parameter has a value, the user sees a message that includes their name.

```text
Hello Martina!
```

However, if the URL doesn't include the `firstName` query parameter or the key has no value, the user sees a generic message. The message contains a fallback value for the `custName` variable.

```text
Hello friend!
```
