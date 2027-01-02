---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f81a940031e9e2c80c953ac7d76f6c4a84544e29c47ac910ea2a4f2e441f3e8
title: Error Handling for Session Expiration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/using/meta-error-handling-session-exp.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-error-handling-session-exp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcbb770be15a9e0b7ca1975734e7a1080404ef3c82cf63aac21c4bf13a266b89
products:
  - Salesforce Platform
---

# Error Handling for Session Expiration

When you sign on via the `login()` call, a new client session begins and a corresponding unique session ID is generated. Sessions automatically expire after the amount of time specified in the **Security Controls** setup area of the Salesforce application (default two hours). When your session expires, the exception code INVALID_SESSION_ID is returned. If this happens, you must invoke the `login()` call again. For more information about `login()`, see the [SOAP API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/).
