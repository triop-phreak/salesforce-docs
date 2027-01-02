---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fbd0c0a769d4ff6926d20b4eef8d10ffd759be7df0c9a7ba9cfce61c5f2e69c
title: Script Tags Transformed to Fetch Calls
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lightning-components-security/guides/lws/lws-script-tags.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-script-tags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1deccf7b4059b09d014f3517e975f8de0a01031d94e79e22c6afef13f61ff09
products:
  - Security
---
# Script Tags Transformed to Fetch Calls

Lightning Web Security (LWS) transforms `<script>` tags into `fetch` calls. LWS downloads the script to evaluate it in the sandbox.

To enable the `fetch` calls to succeed:

- Configure the `connected-src` CSP directive on the Salesforce site where the component runs to allow access to the script resource server. See [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=sf.security_trusted_urls_manage.htm).

- Configure the resource server with cross-origin resource sharing [(CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS) to add the origin of the Salesforce site to its allowed origins list. The component can then access server resources.
