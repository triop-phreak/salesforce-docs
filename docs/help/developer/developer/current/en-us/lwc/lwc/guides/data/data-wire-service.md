---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 245313e45ba4032235b828235d9a0a8062009253ddf16ae55efd534daba1b73a
title: Use the Wire Service to Get Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/data-wire-service.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-wire-service.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abaf1e7cc5467f40c8e81da89d97b3a0c1316f89d991805c382768d340408eef
products:
  - Salesforce Platform
---
# Use the Wire Service to Get Data

To read Salesforce data, Lightning web components use a reactive wire service. Use `@wire` in a component’s JavaScript class to specify a Lightning Data Service (LDS) wire adapter. The wire adapter defines the data shape that the wire service provisions in an immutable stream.

The LDS wire adapters are built on User Interface API or Connect API resources. Each wire adapter provides different Salesforce data and metadata, from individual records and lists of records, to object and layout schema. For example, the `lightning/uiRecordApi` module provides wire adapters to get record data or get default data that's needed to create a record. See the [Reference](https://developer.salesforce.com/docs/platform/lwc/reference/reference.md) section for supported wire adapters.

**note:** Before you use a wire adapter, make sure that there isn’t an easier way to get the data. To view, edit, or create records using a form-based interface, consider the [`lightning-record*form` components](https://developer.salesforce.com/docs/platform/lwc/data/data-get-user-input.md).

To improve performance, always use the wire adapter that returns the least amount data that your use case requires. For example, `getRecord` returns record data, while `getObjectInfo` returns metadata for an object and its fields. To see the data a wire adapter returns, see the **Returns** section for each wire adapter in [lightning/ui\*Api Wire Adapters and Functions](https://developer.salesforce.com/docs/platform/lwc/reference/reference-ui-api.md).

**See Also**

- [lightning/ui\*Api Wire Adapters and Functions](https://developer.salesforce.com/docs/platform/lwc/reference/reference-ui-api.md)
- [Understand the Wire Service](https://developer.salesforce.com/docs/platform/lwc/guide/data-wire-service-about.md)
- [Use the Wire Service with Base Components](https://developer.salesforce.com/docs/platform/lwc/guide/data-wire-base-components.md)
