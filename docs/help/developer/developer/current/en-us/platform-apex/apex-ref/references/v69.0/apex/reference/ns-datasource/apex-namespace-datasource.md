---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ce6a536499b784ebc27dbf067e059b771e6fb26e515115b3462ec9364c6c42a
title: DataSource Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-datasource/apex-namespace-datasource.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-datasource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 156bac0513f4531ccb781ca4009d97202e498e10702980e01d4747602340ea07
products:
  - Salesforce Platform
---

# DataSource Namespace

The `DataSource` namespace provides the classes for the Apex Connector Framework. Use the Apex Connector Framework to develop a custom adapter for Salesforce Connect. Then connect your Salesforce organization to any data anywhere via the Salesforce Connect custom adapter.

The following are the classes in the `DataSource` namespace.

-   **[AsyncDeleteCallback Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/asyncdeletecallback/apex-class-datasource-asyncdeletecallback.md#asyncdeletecallback-class)**  


    A callback class that the `Database.deleteAsync` method references. Salesforce calls this class after the remote `deleteAsync` operation is completed. This class provides the compensating transaction in the completion context of the delete operation. Extend this class to define the actions to execute after the remote delete operation finishes execution.

-   **[AsyncSaveCallback Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/asyncsavecallback/apex-class-datasource-asyncsavecallback.md#asyncsavecallback-class)**  


    A callback class that the `Database.insertAsync` or `Database.updateAsync` method references. Salesforce calls this class after the remote operation is completed. This class provides the compensating transaction in the completion context of the insert or update operation. Extend this class to define the actions to execute after the remote insert or update operation finishes execution.

-   **[AuthenticationCapability Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/authenticationcapability/apex-enum-datasource-authenticationcapability.md)**  


    Specifies the types of authentication that can be used to access the external system.

-   **[AuthenticationProtocol Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/authenticationprotocol/apex-enum-datasource-authenticationprotocol.md)**  


    Determines what type of credentials are used to authenticate to the external system.

-   **[Capability Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/capability/apex-enum-datasource-capability.md)**  


    Declares which functional operations the external system supports. Also specifies required endpoint settings for the external data source definition.

-   **[Column Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/column/apex-class-datasource-column.md#column-class)**  


    Describes a column on a `DataSource.Table`. This class extends the `DataSourceUtil` class and inherits its methods.

-   **[ColumnSelection Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/columnselection/apex-class-datasource-columnselection.md#columnselection-class)**  


    Identifies the list of columns to return during a query or search.

-   **[Connection Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/connection/apex-class-datasource-connection.md#connection-class)**  


    Extend this class to enable your Salesforce org to sync the external system’s schema and to handle queries, searches, and write operations (upsert and delete) of the external data. This class extends the `DataSourceUtil` class and inherits its methods.

-   **[ConnectionParams Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/connectionparams/apex-class-datasource-connectionparams.md#connectionparams-class)**  


    Contains the credentials for authenticating to the external system.

-   **[DataSourceUtil Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/datasourceutil/apex-class-datasource-datasourceutil.md#datasourceutil-class)**  


    Parent class for the `DataSource.Provider`, `DataSource.Connection`, `DataSource.Table`, and `DataSource.Column` classes.

-   **[DataType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/datatype/apex-enum-datasource-datatype.md)**  


    Specifies the data types that are supported by the Apex Connector Framework.

-   **[DeleteContext Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/deletecontext/apex-class-datasource-deletecontext.md#deletecontext-class)**  


    An instance of `DeleteContext` is passed to the `deleteRows()` method on your `Database.Connection` class. The class provides context information about the delete request to the implementor of `deleteRows()`.

-   **[DeleteResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/deleteresult/apex-class-datasource-deleteresult.md#deleteresult-class)**  


    Represents the result of a delete operation on an sObject record. The result is returned by the `DataSource.deleteRows` method of the `DataSource.Connection` class.

-   **[Filter Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/filter/apex-class-datasource-filter.md#filter-class)**  


    Represents a `WHERE` clause in a SOSL or SOQL query.

-   **[FilterType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/filtertype/apex-enum-datasource-filtertype.md)**  


    Referenced by the `type` property on a `DataSource.Filter`.

-   **[IdentityType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/identitytype/apex-enum-datasource-identitytype.md)**  


    Determines which set of credentials is used to authenticate to the external system.

-   **[Order Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/order/apex-class-datasource-order.md#order-class)**  


    Contains details about how to sort the rows in the result set. Equivalent to an `ORDER BY` statement in a SOQL query.

-   **[OrderDirection Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/orderdirection/apex-enum-datasource-orderdirection.md)**  


    Specifies the direction for sorting rows based on column values.

-   **[Provider Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/provider/apex-class-datasource-provider.md#provider-class)**  


    Extend this base class to create a custom adapter for Salesforce Connect. The class informs Salesforce of the functional and authentication capabilities that are supported by or required to connect to the external system. This class extends the `DataSourceUtil` class and inherits its methods.

-   **[QueryAggregation Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/queryaggregation/apex-enum-datasource-queryaggregation.md)**  


    Specifies how to aggregate a column in a query.

-   **[QueryContext Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/querycontext/apex-class-datasource-querycontext.md#querycontext-class)**  


    An instance of `QueryContext` is provided to the [`query`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/connection/apex-class-datasource-connection.md#queryquerycontext) method on your [`DataSource.Connection`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/connection/apex-class-datasource-connection.md#connection-class) class. The instance corresponds to a SOQL request.

-   **[QueryUtils Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/queryutils/apex-class-datasource-queryutils.md#queryutils-class)**  


    Contains helper methods to locally filter, sort, and apply limit and offset clauses to data rows. This helper class is provided for your convenience during early development and tests, but it isn’t supported for use in production environments.

-   **[ReadContext Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/readcontext/apex-class-datasource-readcontext.md#readcontext-class)**  


    Abstract base class for the `QueryContext` and `SearchContext` classes.

-   **[SearchContext Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/searchcontext/apex-class-datasource-searchcontext.md#searchcontext-class)**  


    An instance of `SearchContext` is provided to the [search](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/connection/apex-class-datasource-connection.md#searchsearchcontext) method on your [`DataSource.Connection`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/connection/apex-class-datasource-connection.md#connection-class) class. The instance corresponds to a search or SOSL request.

-   **[SearchUtils Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/searchutils/apex-class-datasource-searchutils.md#searchutils-class)**  


    Helper class for implementing search on a custom adapter for Salesforce Connect.

-   **[Table Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/table/apex-class-datasource-table.md#table-class)**  


    Describes a table on an external system that the Salesforce Connect custom adapter connects to. This class extends the `DataSourceUtil` class and inherits its methods.

-   **[TableResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/tableresult/apex-class-datasource-tableresult.md#tableresult-class)**  


    Contains the results of a search or query.

-   **[TableSelection Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/tableselection/apex-class-datasource-tableselection.md#tableselection-class)**  


    Contains a breakdown of the SOQL or SOSL query. Its properties represent the FROM, ORDER BY, SELECT, and WHERE clauses in the query.

-   **[UpsertContext Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/upsertcontext/apex-class-datasource-upsertcontext.md#upsertcontext-class)**  


    An instance of `UpsertContext` is passed to the `upsertRows()` method on your `Datasource.Connection` class. This class provides context information about the upsert request to the implementor of `upsertRows()`.

-   **[UpsertResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/upsertresult/apex-class-datasource-upsertresult.md#upsertresult-class)**  


    Represents the result of an upsert operation on an external object record. The result is returned by the `upsertRows` method of the `DataSource.Connection` class.

-   **[DataSource Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-datasource/apex-datasource-exceptions.md)**  


    The `DataSource` namespace contains exception classes.


