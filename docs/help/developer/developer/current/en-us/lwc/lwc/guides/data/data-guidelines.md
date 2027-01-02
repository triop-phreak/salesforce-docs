---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d288ca87b1d28ea0543a8ed55854d3d0e0a52216b3e0d1ca1458dabf0759f70
title: Data Guidelines
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/data-guidelines.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-guidelines.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc8630b79d9bc363a6a9a5a83caf2606ef07d899e0c5c2397c9061c4899c0e1a
products:
  - Salesforce Platform
---
# Data Guidelines

The easiest way to work with Salesforce data is to [use base components built on Lightning Data Service (LDS)](#use-base-components-built-on-lightning-data-service).
If you need more flexibility, [use a Lightning Data Service wire adapter](#use-lightning-data-service-wire-adapters-and-functions) directly. Each wire adapter provides different data and metadata. The wire service provisions the data and metadata to your component.

Start with the GraphQL wire adapter if you want to send multiple queries in one operation. Finally, if GraphQL and LDS wire adapters aren’t flexible enough, use Apex.

**important:** Lightning Data Service supports all custom objects and all the [standard objects](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm) that User Interface API supports. Custom metadata types are not supported. Lightning Data Service doesn’t incur any API usage calls, but it is subject to general limits like the numbers of records returned.

## Use Base Components Built on Lightning Data Service

Lightning Data Service manages data for you; changes to a record are reflected in all the technologies built on it.

The base components built on [Lightning Data Service](https://developer.salesforce.com/docs/platform/lwc/data/data-ui-api.md) are `lightning-record-form`, `lightning-record-edit-form`, and `lightning-record-view-form`. They provide a UI to view, create, and edit a record—similar to the record detail page in Salesforce.

Use the `lightning-record*form` components to:

- Create a metadata-driven UI or form-based UI similar to the record detail page in Salesforce.
- Display record values based on the field metadata.
- Display or hide localized field labels.
- Display the help text on a custom field.
- Perform client-side validation and enforce validation rules.

Consider the following guidelines when using the `lightning-record*form` components.

### `lightning-record-form`

This component is the easiest way to display a form to create, edit, or view a record. The form switches between view and edit modes automatically when the user begins editing a field. The component uses the object's default record layout with support for multiple columns. It loads all fields in the object's compact or full layout, or only the fields that you specify.

**note:** To improve performance, specify fields instead of a layout whenever possible. Specify a layout only when you want the administrator, not the component, to control the fields that are provisioned. The component must handle receiving every field that is assigned to the layout for the context user.

### `lightning-record-edit-form` and `lightning-record-view-form`

To customize the form display or provide custom rendering of record data, use `lightning-record-edit-form` (to add or update a record) and `lightning-record-view-form` (to view a record). `lightning-record-edit-form` enables you to prepopulate field values using the `lightning-input-field` component.

See [Work with Records Using Base Components](https://developer.salesforce.com/docs/platform/lwc/data/data-get-user-input-intro.md).

**note:** To create a custom UI or if you don’t need a metadata-driven UI, use a wire adapter.

## Use Lightning Data Service Wire Adapters and Functions

The `lightning/uiGraphQLApi` and `lightning/ui*Api` modules provide the Lightning Data Service (LDS) wire adapters and functions.

### GraphQL Wire Adapter

The GraphQL wire adapter manages your data using LDS via the [`lightning/graphql` module](https://developer.salesforce.com/docs/platform/lwc/reference/graphql/reference-graphql-intro.md). It provides a single endpoint that lets you query exact fields and objects without Apex. It reduces request payloads and minimizes the number of requests you need to fetch data for users, compared to other LWC wire adapters.

GraphQL can be more performant if you're replacing multiple requests via other wire adapters. When working with a large number of records, the wire adapter's pagination functionality can also help you present your data with ease and efficiency.

With shared caching by Lightning Data Service, field-level security, and user and org permissions, you can use GraphQL wire adapter features in these scenarios:

- Send multiple queries in one operation
- Request record data for multiple objects
- Query records with parent and child relationships
- Filter by criteria and order query results
- Work with dynamic record IDs
- Run mutation operations such as creating, updating, or deleting records

See [GraphQL API for LWC](https://developer.salesforce.com/docs/platform/graphql/guide/graphql-wire-lwc.html).

### `lightning/ui*Api` Wire Adapters and Functions

To provision data reactively into your component, use the [wire service](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-service.md). In contrast, imperative JavaScript functions such as `createRecord`, `updateRecord`, and `deleteRecord` run only when you call them in your code—for example, in response to a user action. Imperative calls are explicit operations, not reactive data provisioning.

For example, you use the `@wire` annotation with [`getRecord`](https://developer.salesforce.com/docs/platform/lwc/reference/wire-adapters/reference-wire-adapters-record.md) to access record data so that you can perform business logic or create a form that needs more customization than the LDS base components allow.

To create, edit, or delete single records, call the `createRecord`, `updateRecord`, and `deleteRecord` functions in the [`lightning/ui*Api`](https://developer.salesforce.com/docs/platform/lwc/reference/reference-ui-api.md) module. Like the LDS wire adapters, you can use multiple functions to work with multiple records, but each operation is an independent transaction. To work with multiple records in a single transaction, use Apex.

To display a list of field values, such as a list of contact names, use [`getListUi`](https://developer.salesforce.com/docs/platform/lwc/reference/reference-get-list-ui.md).

You can use multiple wire adapters to provision data for multiple records, but each operation is an independent transaction. To work with multiple records in a single transaction, use Apex.

**note:** To improve performance, use the wire adapter that returns the least amount of data that your use case requires.
For example, the GraphQL wire adapter returns only the data you query. In contrast, the `getRecord` LDS wire adapter returns child relationships and layout types in addition to the fields you specify.

See [Use the Wire Service to Get Data](https://developer.salesforce.com/docs/platform/lwc/data/data-wire-service.md) and [Create a Record](https://developer.salesforce.com/docs/platform/lwc/data/data-create-record.md).

## Use Apex

If you can’t use a base component, and you can’t use the Lightning Data Service wire adapters or functions, use Apex.

Unlike Lightning Data Service data, Apex data is not managed; you must refresh the data. If Apex data is provisioned via the wire service, refresh it by calling [`refreshApex()`](https://developer.salesforce.com/docs/platform/lwc/apex/apex.md), which uses the wire configuration to get data and update the cache. If your code calls an Apex method imperatively, refresh the data by calling the method and then call [`notifyRecordUpdateAvailable(recordIds)`](https://developer.salesforce.com/docs/platform/lwc/reference/reference-notify-record-update.md) to update the cache. You only need to call `notifyRecordUpdateAvailable()` if you expect any relevant data to be updated in the LDS cache.`notifyRecordUpdateAvailable()` signals to LDS that some records are stale and refreshes those records that are in the LDS cache.

**note:** The use of `refreshApex` to refresh data from non-Apex wire adapters is deprecated. To refresh record data returned by a non-Apex wire adapter, use [`notifyRecordUpdateAvailable(recordIds)`](https://developer.salesforce.com/docs/platform/lwc/reference/reference-notify-record-update.md) instead.

Use Apex in these scenarios:

- To work with objects that aren’t [supported by User Interface API](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_get_started_supported_objects.htm), like Task and Event.
- To work with operations that User Interface API doesn’t support, like loading a list of records by criteria (for example, to load the first 200 Accounts with Amount > \$1M).
- To perform a transactional operation. For example, to create an Account and create an Opportunity associated with the new Account. If either create fails, the entire transaction is rolled back.
- To call a method imperatively, as opposed to via the wire service. You may want to call a method imperatively in response to clicking a button, or to delay loading to outside the critical path. When you call an Apex method imperatively, to refresh the data, invoke the Apex method again.

See [Call Apex Methods](https://developer.salesforce.com/docs/platform/lwc/apex/apex.md).

**important:** To prevent code complexity and unwanted side-effects, data should flow in one direction, from parent to child. To trigger a mutation, a component should send an [event](https://developer.salesforce.com/docs/platform/lwc/events/events.md) to its parent. Objects passed to a component are read-only. To mutate the data, a component should make a shallow copy of the objects it wants to mutate. It’s important to understand these concepts when working with data. See [Data Flow](https://developer.salesforce.com/docs/platform/lwc/create/create-components-data-flow.md).

## Apex and Lightning Data Service Considerations

Depending on your use case, you could be working with a combination of Apex and Lightning Data Service (LDS) wire adapters. Consider these guidelines when you work with data returned by Apex and LDS.

- Apex doesn't share a data cache or data store with LDS. Data that you fetch using Apex can be inconsistent with data fetched using LDS wire adapters in both online and offline conditions. For example, your component can behave unexpectedly if it fetches data using Apex and then uses the GraphQL wire adapter to perform a search query on the same data.
- When using SOQL to get data, use the GraphQL wire adapter when performing a fetch and search query. Using the GraphQL wire adapter consistently for both fetch and search can prevent issues such as fetching Apex data while retrieving a corresponding null value on your GraphQL wire adapter.

**See Also**

- [_Component Reference_: `lightning-record-form`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-form)
- [_Component Reference_: `lightning-record-edit-form`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-edit-form)
- [_Component Reference_: `lightning-record-view-form`](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-record-view-form)
