---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 961d758fca7d11cec94f47bece44036e9913b17ecf362008e52702c1f181517a
title: Refresh Component Data with RefreshView API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/data/refreshview/data-refreshview.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/data-refreshview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0db0045f4ffd6b23e910e36603300743d3dd54c68c06da4325ad62ed8c7bb13b
products:
  - Salesforce Platform
---
# Refresh Component Data with RefreshView API

Whether user-driven or app-invoked, the ability to synchronize data without reloading an entire page is a key user experience requirement. The RefreshView API and `lightning/refresh` module provide a standard way to refresh component data in LWC and Aura.

## Synchronize Data Using the RefreshView API

RefreshView API’s detailed control of refresh scope lets you create refined user experiences while maintaining backward compatibility.

RefreshView API gives you the option to update a hierarchy of components, known as a view, without reloading an entire page. This refresh ensures complete synchronization with data externally sourced by components that subscribe to the refresh event in that view. RefreshView API supports refreshes that are triggered by end users or web components. RefreshView API provides a standard mechanism for data refresh experiences in LWC components, allowing flexible control of refresh scopes.

RefreshView API can refresh data for Salesforce platform containers and custom LWC and Aura components.

Lightning Data Service supports RefreshView API. However, a custom component must initiate the actual data refresh. For example, call [`refreshApex()`](https://developer.salesforce.com/docs/platform/apex/apex.md) to refresh Apex data provisioned via the wire service. Or call [`refreshGraphQL()`](https://developer.salesforce.com/docs/platform/reference/graphql/reference-refreshgraphql.md) to update the data provisioned by the GraphQL wire adapter. See [Data Guidelines](https://developer.salesforce.com/docs/platform/lwc/data-guidelines.md).

## Limitations for Using RefreshView API

RefreshView API can work in orgs that have enabled
[Lightning Web Security](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/lws-intro.html) or [Lightning Locker](https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-intro.html). The protocol for registering containers and handlers is different for each security architecture.

The [base components for Aura](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/lightning_overview.htm) currently don’t support RefreshView API.

**note:** If a component uses the wire service, record data is updated via the `@wire(getRecord)`. Lightning Data Service keeps the data provisioned by the wire service updated each time the record is changed via any Lightning Data Service calls. If the record is updated via a server action such as an Apex call, call `notifyRecordUpdateAvailable` to update the `@wire`. These calls are done outside the context of RefreshView API.

**See Also**

- [RefreshView API User Experience](https://developer.salesforce.com/docs/platform/data/refreshview/data-refreshview-intro.md)
- [Considerations for Using RefreshView API](https://developer.salesforce.com/docs/platform/data/refreshview/data-refreshview-considerations.md)
- [Refresh Action](https://developer.salesforce.com/docs/platform/reference/state-managers/reference-state-managers-use.md#refresh-action) on state managers
