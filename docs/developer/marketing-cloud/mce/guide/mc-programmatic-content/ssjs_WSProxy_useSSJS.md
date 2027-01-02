---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67736473ac550a3a9864424025bd9fefab8af33961282f8e9b74566773d99c02
title: Use Server-Side JavaScript via WSProxy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_WSProxy_useSSJS.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_WSProxy_useSSJS.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 065964ad8f1f3942efe04007a9760fd3de0c5e9c8c035afe6c46e5ca062e1739
products:
  - Marketing Cloud Engagement
---
# Use Server-Side JavaScript via WSProxy

Some functions for accessing SOAP object data, including the SSJS core library functions, are wrappers around AMPscript functions. These legacy functions run slowly because of the overhead involved in translating between languages. Because the WSProxy object is native to Marketing Cloud Engagement, API calls run faster than core SSJS calls. The syntax for the WSProxy object is more similar to standard JavaScript than the core functions.

The WSProxy object is available in all non-send contexts and has the same restrictions as other methods of accessing SOAP API object data.

To start using WSProxy, create an object to handle the proxying of calls.

```js
var api = new Script.Util.WSProxy();
```
