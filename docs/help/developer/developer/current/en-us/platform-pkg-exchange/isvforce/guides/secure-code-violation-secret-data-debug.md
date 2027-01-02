---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c50ae35a6a7f6590da9f7797f3422e8a0163422e56e03e651d022b6225f5973d
title: Expose Secret Data When Debugging
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-violation-secret-data-debug.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-violation-secret-data-debug.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00b92722d5ce3b8a03df191e3b6c8d381e5e8c6a61d3b192b117e28a43bfa7c5
products:
  - AppExchange
---

# Expose Secret Data When Debugging

In production environments, logging secret data with debug statements is a security vulnerability. Don’t log secret data, sensitive information, passwords, keys, or stack traces in production environments. Redact the data or omit it from the logs.

Revealing secret data with debug statements makes it difficult for the Salesforce org admin to control access to the data. Typically, the profiles permitted to view logs aren’t the same profiles that are permitted to view secrets.

## Apex Example

In this Apex code, `authenticationToken` is a cryptographic secret written to the debug log. To avoid this vulnerability, remove the `system.debug` statement from the production code.

```apex
if (varCount > 0){
   sensitiveUserData = JSON.serialize(AssignUsrs);
   ReqSignature = RequestWrapper.generateHmacSHA256Signature(sensitiveUserData, authenticationToken);
   system.debug('Token--->'+authenticationToken);
}
```

