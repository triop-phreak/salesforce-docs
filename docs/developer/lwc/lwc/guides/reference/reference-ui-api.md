---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 326c082454f8053ac3f80e4f1a6e9a9aa46ad571a53b52cd9e67de3a5c235b53
title: lightning/ui*Api Wire Adapters and Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/reference-ui-api.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-ui-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9df6cbcd4ab60f544da66b94b4b5b4a1be3ee6b14160fca20944c889d5bfbc10
products:
  - Salesforce Platform
---
# `lightning/ui*Api` Wire Adapters and Functions

Wire adapters and JavaScript functions in these modules are built on top of Lightning Data Service (LDS) and User Interface API. Use these wire adapters and functions to work with Salesforce data and metadata.

- [`lightning/uiAppsApi` (Beta)](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-ui-api-apps.md)
- [`lightning/uiLayoutApi`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-ui-layout-api.md)
- [`lightning/uiLearningPlatformApi`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-ui-learning-platform-api.md)
- [`lightning/uiListsApi`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-ui-api-lists-ui.md)
- [`lightning/uiListApi` (Deprecated)](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-ui-api-list-ui.md)
- [`lightning/uiObjectInfoApi`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-ui-api-object-info.md)
- [`lightning/uiRecordApi`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-ui-api-record.md)
- [`lightning/uiRelatedListApi`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-ui-api-related-list.md)

The **Syntax** sections in the following topics use TypeScript formatting. We use this formatting to make the API syntax easier to understand. For example, functions may be described by the function name, parameter name and type, and a return type like this.

```javascript
createRecord(recordInput: Record): Promise<Record>
```

Optional parameters are appended with `?` like `objectInfo?: ObjectInfo`. For more information, see the [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/functions.html).

**note:** [TypeScript support](https://developer.salesforce.com/docs/platform/lwc/guide/ts.html) is in developer preview. We're working on adding type definitions for components and modules in the `lightning` namespace.


For information about how LDS and User Interface API work, see [Lightning Data Service](https://developer.salesforce.com/docs/platform/lwc/data/data-ui-api.md).

**See Also**

- [Lightning Data Service](https://developer.salesforce.com/docs/platform/lwc/data/data-ui-api.md)
- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-service-about.md)
