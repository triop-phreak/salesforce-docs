---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f92d785962073d68f134891f31331def7aac64919c2c3dd5c2d5736cbe73133
title: Disable Caching During Development
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/debug/debug-disable-caching.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/debug-disable-caching.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8941ba4f96af1c2d6907808d67492e1dbd6f9e0d3ab4f3bfdf6c2f3c9ac9fcc4
products:
  - Salesforce Platform
---
# Disable Caching During Development

Disable the secure and persistent browser caching setting in a sandbox or Developer Edition org to see the effect of any code changes without emptying the cache.

The caching setting improves page reload performance by avoiding extra round trips to the server.

**warning:** Disabling secure and persistent browser caching has a significant negative performance impact on Lightning Experience. Always enable the setting in production orgs.

1.  From Setup, enter `Session` in the Quick Find box, and then select **Session Settings**.

2.  Deselect the checkbox for **Enable secure and persistent browser caching to improve performance**.

3.  Click **Save**.

After disabling the browser caching setting, you can reload a page to test your code changes without clearing your cache. We recommend that you reenable the browser caching setting after debugging your code.

**See Also**

- [Enable Debug Mode in Salesforce](https://developer.salesforce.com/docs/platform/lwc/debug/debug-mode-enable.md)
