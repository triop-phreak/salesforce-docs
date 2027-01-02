---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa00fcefccdfd01c6efdf0b9c8cf2cecf1bd65ac5d11655c7d3187682482fe78
title: Supported JavaScript
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/get-started/get-started-supported-javascript.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/get-started-supported-javascript.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbb88f512a004d392724a1bb31663bb9f074ee3633d1e61830a1d4ff20a3a567
products:
  - Salesforce Platform
---
# Supported JavaScript

To develop Lightning web components, use the latest versions of JavaScript.

LWC supports the same browsers as Lightning Experience—the latest stable versions of Edge, Chrome, Firefox, and Safari. To develop Lightning web components for these browsers, you can use any JavaScript feature that the browser supports and that Lightning Locker allows.

[Lightning Web Security (LWS)](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-intro.html) is a newer security architecture for Lightning components that Salesforce first introduced in Spring ’22. LWS is based on the latest web standards and helps prevent unsafe code behavior by running components in virtual JavaScript sandboxes. To writer code that's compatible with LWS, use [LWS tools](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-tools.html).

[Lightning Locker](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-intro.html) is the legacy security architecture for Lightning components. It provides component isolation and security that allows code from many sources to execute and interact using safe, standard APIs and event mechanisms. To write code that’s compatible with Locker, use [Locker tools](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-tools.html).

Both LWS and Lightning Locker enforce [JavaScript strict mode](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/js-strict-mode-intro.html).

**tip:** To learn JavaScript (or if you want a refresher), start with the [Modern JavaScript Development](https://trailhead.salesforce.com/en/content/learn/modules/modern-javascript-development?trail_id=learn-to-work-with-javascript) Trailhead module.

This developer guide explains how to develop Lightning web components and documents the LWC-specific JavaScript functions, such as for wire adapters that let you work with Salesforce data.

This developer guide doesn’t document standard JavaScript or teach JavaScript fundamentals. Standard JavaScript is documented in the [Mozilla Developer Network (MDN) JavaScript Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference). If you’re looking for documentation for a function, try MDN first. For example, if you’re looking for information about `addEventListener()`, use MDN.

**note:** Salesforce ended support for [Internet Explorer 11](https://developer.salesforce.com/docs/platform/lwc/get-started/get-started-supported-browsers.md) on January 1, 2023. After Winter '24, you can no longer use Internet Explorer 11 and other legacy browsers to view or access Lightning Experience.

**See Also**

- [Leveraging the Newest ESXX Features in LWC](https://developer.salesforce.com/blogs/2021/02/leveraging-the-newest-esxx-features-in-lwc.html)
- [_Salesforce Help_: Considerations for Microsoft Internet Explorer](https://help.salesforce.com/s/articleView?id=xcloud.getstart_browser_considerations_ie.htm)
