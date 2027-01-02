---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c9d642cc35384700ca6989b854ff354fc56ad958d9ca77411c52e959b91dba1
title: remote Function Syntax and Parameters
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-remotefunction-syntax.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-remotefunction-syntax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6be620da26a7eb9eaae4f0997bf4042731cd36d1d83029059391a4ea8227ada
products:
  - Salesforce Platform
---

# remote Function Syntax and Parameters

AJAX proxy uses `remoteFunction` to proxy calls.

The `remoteFunction` syntax and parameters:

```javascript
sforce.connection.remoteFunction({ 
url : endpoint_url, 
onSuccess : callback_method 
onFailure : error_callback 
method : http_method 
mimeType : "text/plain" | "text/xml" 
async : true | false 
requestHeaders : http_headers 
requestData : http_post_data 
cache : true | false 
timeout : client_side_timeout_in_ms 
});
```

**note:** `cache` and `timeout` are available in version 10.0 and later.

