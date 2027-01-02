---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8c0f54b2a87b68c5e212064505874fc7ddf35d1c7d2e5239b794d918f919d82
title: Key Concepts About the Apex Connector Framework
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/externaldata/apex-connector-concepts.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connector-concepts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a460ea99f47b9ff196c7666ab72a682c0d9a5f800ffba0ed3806c78b7f03210c
products:
  - Salesforce Platform
---

# Key Concepts About the Apex Connector Framework

The `DataSource` namespace provides the classes for the Apex Connector Framework. Use the Apex Connector Framework to develop a custom adapter for Salesforce Connect. Then connect your Salesforce org to any data anywhere via the Salesforce Connect custom adapter.

We recommend that you learn about some key concepts to help you use the Apex Connector Framework effectively.

- **[External IDs for Salesforce Connect External Objects](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-external-id.md)**


    When you access external data with a custom adapter for Salesforce Connect, the values of the External ID standard field on an external object come from the `DataSource.Column` named `ExternalId`.

- **[Authentication for Salesforce Connect Custom Adapters](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-authentication.md)**


    Your `DataSource.Provider` class declares what types of credentials can be used to authenticate to the external system.

- **[Callouts for Salesforce Connect Custom Adapters](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-callouts.md)**


    Just like any other Apex code, a Salesforce Connect custom adapter can make callouts. If the connection to the external system requires authentication, incorporate the authentication parameters into the callout.

- **[Paging with the Apex Connector Framework](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-paging.md)**


    When displaying a large set of records in the user interface, Salesforce breaks the set into batches and displays one batch. You can then page through those batches. However, custom adapters for Salesforce Connect don’t automatically support paging of any kind. To support paging through external object data that’s obtained by a custom adapter, implement server-driven or client-driven paging.

- **[queryMore with the Apex Connector Framework](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-querymore.md)**


    Custom adapters for Salesforce Connect don’t automatically support the `queryMore` method in API queries. However, your implementation must be able to break up large result sets into batches and iterate over them by using the `queryMore` method in the SOAP API. The default batch size is 500 records, but the query developer can adjust that value programmatically in the query call.

- **[Aggregation for Salesforce Connect Custom Adapters](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-aggregation.md)**


    If you receive a `COUNT()` query, the selected column has the value `QueryAggregation.COUNT` in its `aggregation` property. The selected column is provided in the `columnsSelected` property on the `tableSelection` for the `DataSource.QueryContext`.

- **[Filters in the Apex Connector Framework](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-filters.md)**


    The `DataSource.QueryContext` contains one `DataSource.TableSelection`. The `DataSource.SearchContext` can have more than one `TableSelection`. Each `TableSelection` has a `filter` property that represents the `WHERE` clause in a SOQL or SOSL query.
