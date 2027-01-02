---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb58adce11fafae2870d7677ccad2b7bab352e2ad33c3475991fa80c2b7dfd81
title: Disable Caching Setting During Development
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/debug/debug-disable-caching.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/debug-disable-caching.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a68094ef06a778aa195a212c13873d121ea4e6fac0a7511d13701400f765c0d
products:
  - Salesforce Platform
---

# Disable Caching Setting During Development

Disable the secure and persistent browser caching setting during development in a sandbox or Developer Edition org to see the effect of any code changes without needing to empty the cache.

The caching setting improves page reload performance by avoiding extra round trips to the server.

**warning:** Disabling secure and persistent browser caching has a significant negative performance impact on Lightning Experience. Always enable the setting in production orgs.

1.  From Setup, enter `Session` in the `Quick Find` box, and then select **Session Settings**.

2.  Deselect the checkbox for “Enable secure and persistent browser caching to improve performance”.

3.  Click **Save**.


**See Also**  


-   [Enable Secure Browser Caching](https://developer.salesforce.com/docs/platform/aura-platform/perf/perf-secure-browser-caching.md)

