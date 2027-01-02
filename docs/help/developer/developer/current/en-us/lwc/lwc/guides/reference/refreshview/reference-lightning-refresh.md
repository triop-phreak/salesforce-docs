---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e32679c8e9532d739d2fdd5aa9e49c3042eae6c904e5baee515440a8b1f4beb7
title: lightning/refresh Module
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/refreshview/reference-lightning-refresh.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refresh.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd201e8d44e6f19434e761e055a38f6453edb44212466103355200f712a444f5
products:
  - Salesforce Platform
---
# `lightning/refresh` Module

The `lightning/refresh` module provides you with the RefreshView API to refresh component data in a standard way.

`lightning/refresh` provides several methods:

- [registerRefreshContainer()](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refreshview-registerrefreshcontainer.md)
- [registerRefreshHandler()](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refreshview-registerrefreshhandler.md)
- [unregisterRefreshContainer()](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refreshview-unregisterrefreshcontainer.md)
- [unregisterRefreshHandler()](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refreshview-unregisterrefreshhandler.md)

When a refresh process completes, the [status](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refreshstatus-constants.md) is returned via a promise.
You can signal a refresh with [`RefreshEvent`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refreshevent-data-type.md) and register to receive `RefreshEvent`.

**See Also**

- [Use RefreshView API](https://developer.salesforce.com/docs/platform/data/refreshview/data-refreshview-api.md)
