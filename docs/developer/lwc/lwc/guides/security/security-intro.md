---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b55331fe79bcb19c82a37fdb969ac95894066b03d6241e8161f92fe35500ad87
title: Develop Secure Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/security/security-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/security-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f12499f2193ed5fab95782a79cea4e30951910747fedd3867c96358b642c8e3
products:
  - Salesforce Platform
---
# Develop Secure Code

Lightning web components (LWC) have a client-side security architectural layer that protects your custom components by automatically blocking or modifying any insecure behavior of APIs. This layer prevents components from accessing data that belongs to platform code or components from other namespaces without explicit permission.

To learn how to build components that work with the new architecture [Lightning Web Security (LWS)](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-intro.html) or the legacy architecture [Lightning Locker](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-intro.html), see [_Security for Lightning Components_](https://developer.salesforce.com/docs/platform/lightning-components-security/guide).

Regardless of the security architecture, LWC use [JavaScript strict mode](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/js-strict-mode-intro.html) to turn on native security features in the browser and [Content Security Policy (CSP)](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/content-security-policy-intro.html) rules to control the source of content that can be loaded on a page.

**See Also**

- [_Security for Lightning Components_: How Lightning Web Security Compares to Lightning Locker](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/get-started-compare-lws-locker.html)
- [_Salesforce Developers Blog_: What ISV Partners Need to Know About Lightning Web Security](https://developer.salesforce.com/blogs/2022/12/what-isv-partners-need-to-know-about-lightning-web-security)
