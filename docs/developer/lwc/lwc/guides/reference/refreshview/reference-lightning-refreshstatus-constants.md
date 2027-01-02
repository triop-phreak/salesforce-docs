---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b25582a3429d21065ee39f0643d2582fcdd5f2324225f8670e0f60cac52392b1
title: RefreshStatus Constants
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/refreshview/reference-lightning-refreshstatus-constants.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-refreshstatus-constants.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 131e4c11481f856ba83d38f37b20ebbf125dafe28c968d01cc83502f056b23e4
products:
  - Salesforce Platform
---
# RefreshStatus Constants

Status enum that represents the overall status of the refresh process. When a refresh process completes, this status is emitted to a registered refresh container via a `Promise` result.

- `RefreshError`
  - The refresh process couldn’t run on descendant refresh handler nodes.
- `RefreshComplete`
  - Default. The refresh process has completed on all descendant refresh handler nodes.
- `RefreshCompleteWithErrors`
  - The refresh process has completed on descendant refresh handler nodes, but some children have reported an error.

```javascript
@type {{RefreshCompleteWithErrors: number, RefreshError: number, RefreshComplete: number}}

export const REFRESH_ERROR = 0;
export const REFRESH_COMPLETE = 1;
export const REFRESH_COMPLETE_WITH_ERRORS = 2;

```

**See Also**

- [Use RefreshView API](https://developer.salesforce.com/docs/platform/data/refreshview/data-refreshview-api.md)
- [RefreshView API Example](https://developer.salesforce.com/docs/platform/data/refreshview/data-refreshview-example.md)
