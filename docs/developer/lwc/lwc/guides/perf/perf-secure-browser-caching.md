---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d70a7acd3f94ecc7a5bef9b4a2ce1ff921edcf20c552dcf510cceb1b94cb0731
title: Enable Secure Browser Caching
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/perf/perf-secure-browser-caching.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/perf-secure-browser-caching.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 024dad9a0c2cb44206a5747f9c254aa30150740985690141bd4363f8f25c10a4
products:
  - Salesforce Platform
---
# Enable Secure Browser Caching

Enable secure data caching in the browser to improve page reload performance by avoiding extra round trips to the server.

This setting is selected by default.

**important:** Disabling secure and persistent browser caching has a significant negative performance impact on Lightning Experience. Only disable in these scenarios.

- Your company’s policy doesn’t allow browser caching, even if the data is encrypted.
- During development in a sandbox or Developer Edition, you want to see the effect of any code changes without emptying the secure cache.

1.  From Setup, enter `Session` in the Quick Find box, and then select **Session Settings**.

2.  Select the checkbox for “Enable secure and persistent browser caching to improve performance”.

3.  Click **Save**.

**note:** Enabling secure and persistent data caching impacts record pages in Experience Cloud. Updates on fields aren’t observed immediately. To see the latest changes immediately, log out and log back in. Other users don't see the change until the cache is deleted or invalidated.

**See Also**

- [Disable Caching During Development](https://developer.salesforce.com/docs/platform/lwc/debug/debug-disable-caching.md)
