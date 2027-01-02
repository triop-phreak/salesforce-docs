---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78a75e3423b461ddc7e01fda75b646c65a2648d7e38141eaf08d721e10c23610
title: Provider Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-datasource/provider/apex-class-datasource-provider.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-provider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e342436c44372f17bc987aeacf2478e92aad09bc61f05675e00c04e966553c68
products:
  - Salesforce Platform
---

# Provider Class

Extend this base class to create a custom adapter for Salesforce Connect. The class informs Salesforce of the functional and authentication capabilities that are supported by or required to connect to the external system. This class extends the `DataSourceUtil` class and inherits its methods.

## Namespace

[DataSource](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datasource.md)

## Usage

Create an Apex class that extends `DataSource.Provider` to specify the following.

-   The types of authentication that can be used to access the external system
-   The features that are supported for the connection to the external system
-   The Apex class that extends `DataSource.Connection` to sync the external system’s schema and to handle the queries and searches of the external data

The values that are returned by the `DataSource.Provider` class determine which settings are available in the external data source definition in Salesforce. To access the external data source definition from Setup, enter `External Data Sources` in the `Quick Find` box, then select **External Data Sources**.



-   **[Provider Methods](#provider-methods)**  


## Provider Methods

The following are methods for `Provider`.

-   **[getAuthenticationCapabilities()](#getauthenticationcapabilities)**  


    Returns the types of authentication that can be used to access the external system.

-   **[getCapabilities()](#getcapabilities)**  


    Returns the functional operations and endpoint settings that the external system supports.

-   **[getConnection(connectionParams)](#getconnectionconnectionparams)**  


    Returns a connection that points to an instance of the external data source.


### getAuthenticationCapabilities()

Returns the types of authentication that can be used to access the external system.

When you call this method, be sure the list of the external system’s authentication capabilities always contains the same values. The returned authentication types should never change based on runtime conditions, user context, dynamic queries, or any other conditions. Returning different authentication types for an external system can lead to errors that are difficult to troubleshoot.

For example, if your external system supports OAuth and Anonymous authentication, always return these types every time this method is called. Don’t query the database, make callouts, or use conditional logic that varies the results of this method.

#### Signature

`public List<DataSource.AuthenticationCapability> getAuthenticationCapabilities()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[DataSource.AuthenticationCapability](https://developer.salesforce.com/docs/platform/apex-ref/references/authenticationcapability/apex-enum-datasource-authenticationcapability.md)>

### getCapabilities()

Returns the functional operations and endpoint settings that the external system supports.

When you call this method, be sure the list of the external system’s capabilities always contains the same values. The returned capabilities should never change based on runtime conditions, user context, dynamic queries, or any other conditions. Returning different capabilities for an external system can lead to errors that are difficult to troubleshoot.

For example, if your external system supports the `ROW_QUERY` and `SEARCH` operations, always return these capabilities every time this method is called. Don’t query the database, make callouts, or use conditional logic that varies the results of this method.

#### Signature

`public List<DataSource.Capability> getCapabilities()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[DataSource.Capability](https://developer.salesforce.com/docs/platform/apex-ref/references/capability/apex-enum-datasource-capability.md)>

### getConnection(connectionParams)

Returns a connection that points to an instance of the external data source.

#### Signature

`public DataSource.Connection getConnection(DataSource.ConnectionParams connectionParams)`



#### Parameters

-   **_connectionParams_**:

    Type: [DataSource.ConnectionParams](https://developer.salesforce.com/docs/platform/apex-ref/references/connectionparams/apex-class-datasource-connectionparams.md#connectionparams-class)

    Credentials

    for authenticating to the external system.


#### Return Value

Type: [DataSource.Connection](https://developer.salesforce.com/docs/platform/apex-ref/references/connection/apex-class-datasource-connection.md#connection-class)

