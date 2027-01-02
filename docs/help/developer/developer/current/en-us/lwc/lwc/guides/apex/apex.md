---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 450171255dae8d57b2ccb92f462289b004660560f15514bf1982626acb460b6a
title: Call Apex Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/apex/apex.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/apex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50d51b6650a294da962491e7299f4ffac376e6785b7849cd423900ff4e37048b
products:
  - Salesforce Platform
---
# Call Apex Methods

Lightning web components can import methods from Apex classes. The imported methods are functions that the component can call either via `@wire` or imperatively.

Before you use an Apex method, make sure that there isn’t an easier way to get the data, for example, using a base component such as `lightning-record-form`. See [Data Guidelines](https://developer.salesforce.com/docs/platform/lwc/data/data-guidelines.md).

**important:** Assume that Apex methods provision immutable data, even if it's possible to mutate the data today. It's a best practice to treat all data that a component receives as immutable. To mutate the data, make a shallow copy of the objects you want to mutate. It’s important to understand this concept when working with data. See [Data Flow](https://developer.salesforce.com/docs/platform/lwc/create/create-components-data-flow.md).

To call an Apex method:

- [Import the Apex method](https://developer.salesforce.com/docs/platform/lwc/guide/apex-import-method.md)
- [Expose the Apex method to a component](https://developer.salesforce.com/docs/platform/lwc/guide/apex-expose-method.md)

Consider several ways to call an Apex method:

- [Wire an Apex method to a component](https://developer.salesforce.com/docs/platform/lwc/guide/apex-wire-method.md)
- [Call an Apex method imperatively](https://developer.salesforce.com/docs/platform/lwc/guide/apex-call-imperative.md)

When calling an Apex method, it's helpful to [cache the Apex method results on the client-side](https://developer.salesforce.com/docs/platform/lwc/guide/apex-result-caching.md). We also recommend [importing references to objects and fields](https://developer.salesforce.com/docs/platform/lwc/guide/apex-schema.md).

## Example

The [lwc-recipes](https://github.com/trailheadapps/lwc-recipes) repo has several components that call Apex methods. Look for components whose names start with `apex`.

## Apex Limits

Apex limits are applied per invocation of an Apex method. If your JavaScript code invokes multiple Apex methods via `@wire` or imperatively, the Apex limits are applied separately to each method call.

The framework queues up Apex actions before sending them to the server. If there are more than 2,500 actions in a batched request, you may get a 413 HTTP error code. See [Batching of Apex Actions](https://developer.salesforce.com/docs/platform/lwc/guide/apex-batched-actions.md).

**See Also**

- [Work with Records Using Base Components](https://developer.salesforce.com/docs/platform/lwc/data/data-get-user-input-intro.md)
- [Lightning Data Service](https://developer.salesforce.com/docs/platform/lwc/data/data-ui-api.md)
- [Handle Errors from Apex](https://developer.salesforce.com/docs/platform/lwc/guide/apex-error-handling.md)
