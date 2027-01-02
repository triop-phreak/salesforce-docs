---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc391a546e22acecc09c3a013ae8f9b3c3609d36dbf1c4b60b38082d0474a803
title: HTTPHeader Object Utility Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_utilitiesHTTPHeaderObject.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_utilitiesHTTPHeaderObject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa1fcb8de38efb35d7ce68f6789beef1b9978f808c96794dc4b5748862943b18
products:
  - Marketing Cloud Engagement
---
# HTTPHeader Object Utility Functions

Use these functions to add, retrieve, and remove information from an HTTP header.

- `HTTPHeader.GetValue(key)` reads a header from the incoming request.
- `HTTPHeader.SetValue(key, value)` and `HTTPHeader.Remove(key)` change headers on the outgoing response. `HTTPHeader.Remove()` doesn't return a value.

Because `GetValue()` reads request headers and `SetValue()` sets response headers, `GetValue()` doesn't return a value that you set with `SetValue()`.

## Load

In your Server-side JavaScript code, first load the core library by using this syntax:

```js
Platform.Load("core", "1");
```
