---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d21356de41377e7507093a35b87361afed990cd17a98481faf3d1feb66ea8701
title: lightning/stateManager* State Managers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/state-managers/reference-state-managers.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9dea282514d33ff36ca30460f06cf6f1a7f3abcf3a2820dd4d8fa67c780d5ea2
products:
  - Salesforce Platform
---
# `lightning/stateManager*` State Managers

Using state managers, pro-code developers can decouple data-related concerns from component logic. Moving data access out of individual components and into a dedicated state layer helps the Salesforce platform manage data more efficiently. This separation is especially useful for complex applications with many synchronized components, as data is managed separately from user interface concerns.

**note:** State management is not available in Experience Cloud at this time.

## State Managers Versus Wire Adapters

Lightning Data Service (LDS) wire adapters perform read operations and imperative functions for mutation operations (creates, updates, and deletes) on platform data. They're coupled to a specific component and are the preferred choice for standalone, context-independent units that access data at the component level.

You can't use wire adapters within state managers because wire adapters require a component context and state managers aren't components. While you can technically replace a wire adapter with a built-in state manager, this doesn't reap the architectural benefits of setting up state management.

Instead, use state managers when your goal is to build a coordinated, consolidated data-access system at the page or app level. They should bridge multiple elements and manage complex data retrieval or metadata parsing in one location. See [Best Practices for State Manager Design](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-design.md) for more detailed guidelines.

## Built-In State Managers

To support state manager composition, Salesforce provides a set of built-in state managers that wrap LDS access to the most common UI API data and metadata. These state managers follow a consistent design pattern, and participate fully in the LDS normalization, caching, and subscription mechanisms.

State managers in these modules are built on top of Lightning Data Service (LDS) and User Interface API. Use these state managers to work with Salesforce data and metadata.

- [`lightning/stateManagerLayout`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-manager-layout.md)
- [`lightning/stateManagerObjectInfo`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-manager-object-info.md)
- [`lightning/stateManagerObjectInfos`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-manager-object-infos.md)
- [`lightning/stateManagerRecord`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-manager-record.md)
- [`lightning/stateManagerRelatedListInfo`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-manager-related-list-info.md)
- [`lightning/stateManagerRelatedListRecords`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-manager-related-list-records.md)
- [`lightning/stateManagerRelatedListsInfo`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-manager-related-lists-info.md)

**See Also**

- [State Management](https://developer.salesforce.com/docs/platform/state-management/state-management.md)
- [Use `lightning/stateManager*` State Managers](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use.md)
- [Refresh Action](https://developer.salesforce.com/docs/platform/lwc/guide/reference-state-managers-use.md#refresh-action)
- [Lightning Data Service](https://developer.salesforce.com/docs/platform/data/data-ui-api.md)
- [User Interface API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/)
