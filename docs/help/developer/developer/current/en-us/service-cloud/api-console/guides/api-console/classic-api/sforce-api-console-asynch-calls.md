---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e5ca2247c6c7a9c68a4fd6c26d2757b507ffdebb5e6c435915a8a14b5160aa2
title: Asynchronous Calls with the Salesforce Console Integration Toolkit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/sforce-api-console-asynch-calls.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-asynch-calls.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 369d785b0b13bc9cf59cf3c8110995b66997affef160fde916c3a4d87c1275e3
products:
  - Service Cloud
---

# Asynchronous Calls with the Salesforce Console Integration Toolkit

The Salesforce Console Integration Toolkit lets you issue asynchronous calls. Asynchronous calls allow the client-side process to continue instead of waiting for a callback from the server. To issue an asynchronous call, you must include an additional parameter with the API call, which is referred to as a callback function. Once the result is ready, the server invokes the callback method with the result.

Asynchronous syntax:

```javascript
method('ARG1','ARG2', ..., CALLBACK_METHOD);
```

Where `ARG1`, `ARG2`, and `CALLBACK_METHOD` are variables.

For example:

```javascript
//Open a new primary tab with the Salesforce home page in it
   sforce.console.openPrimaryTab(null, 'https://salesforce.com', 
      false, 'Salesforce', callback);

```



