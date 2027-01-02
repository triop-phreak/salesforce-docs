---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db5935461435e69c1caa152523584153d24bdbcb7571ee31843e1570d2bf811f
title: REST Header Examples
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/guides/intro-rest-header-examples.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-header-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9d6d18ea2e079a4ca60d5a15e122d5d56c83045cd701ee46030dd7f305a4745
products:
  - Salesforce Platform
---

# REST Header Examples

Use these examples to understand REST headers.

REST headers in the Tooling API WSDL are described in [REST Headers for Tooling API](https://developer.salesforce.com/docs/platform/api-tooling/references/rest-headers/intro-api-tooling-rest-headers.html). For more details about REST Resources, see the _REST API Developer Guide_.

The following examples use Apex to execute REST requests with headers. You can use any standard REST tool to access Tooling REST API.

**note:** The examples in this guide use a production login URL with _MyDomainName_ in place of the org’s My Domain name. The format for sandbox login URLs differs. To use these examples, update the login URL. You can find the My Domain name and My Domain login URL for your org on the My Domain page in Setup.

First, set up the connection to your org and the HTTP request type:



```apex
HttpRequest req = new HttpRequest();
req.setHeader('Authorization', 'Bearer ' + UserInfo.getSessionID());
req.setHeader('Content-Type', 'application/json');
```

At the end of each request, add the following code to send the request and retrieve the body of the response:



```apex
Http h = new Http();
HttpResponse res = h.send(req);
system.debug(res.getBody());
```
