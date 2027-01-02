---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59655473d3073de08ecf1b1e80067cf1aca335e5aab40cf9988839e950070fe1
title: ConnectionParams Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-datasource/connectionparams/apex-class-datasource-connectionparams.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-connectionparams.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe38ea32f91f33ce7e9f364158672c022c83cc7f63a66820410349ab7c45c350
products:
  - Salesforce Platform
---

# ConnectionParams Class

Contains the credentials for authenticating to the external system.

## Namespace

[DataSource](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-datasource.md)

## Usage

If your extension of the [`DataSource.Provider`](https://developer.salesforce.com/docs/platform/apex-ref/references/provider/apex-class-datasource-provider.md) class returns [`DataSource.AuthenticationCapability`](https://developer.salesforce.com/docs/platform/apex-ref/references/authenticationcapability/apex-enum-datasource-authenticationcapability.md) values that indicate support for authentication, the [`DataSource.Connection`](https://developer.salesforce.com/docs/platform/apex-ref/references/connection/apex-class-datasource-connection.md) class is instantiated with a [`DataSource.ConnectionParams`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-datasource-connectionparams.md) instance in the constructor.

The authentication credentials in the `DataSource.ConnectionParams` instance depend on the `Identity Type` field of the external data source definition in Salesforce.

-   If `Identity Type` is set to `Named Principal`, the credentials come from the external data source definition.
-   If `Identity Type` is set to `Per User`:

    -   For queries and searches, the credentials are specific to the current user who invokes the query or search. The credentials come from the user’s authentication settings for the external system.
    -   For administrative connections, such as syncing the external system’s schema, the credentials come from the external data source definition.

The values in this class can appear in debug logs and can be accessed by users who have the “Author Apex” permission. If you require better security, we recommend that you specify named credentials instead of URLs as your Apex callout endpoints. Salesforce manages all authentication for Apex callouts that specify a named credential as the callout endpoint so that your code doesn’t have to.



-   **[ConnectionParams Properties](#connectionparams-properties)**  


## ConnectionParams Properties

The following are properties for `ConnectionParams`.

-   **[certificateName](#certificatename)**  


    The name of the certificate for establishing each connection to the external system.

-   **[endpoint](#endpoint)**  


    The URL of the external system.

-   **[oauthToken](#oauthtoken)**  


    The OAuth token that’s issued by the external system.

-   **[password](#password)**  


    The password for authenticating to the external system.

-   **[principalType](#principaltype)**  


    An instance of [DataSource.IdentityType](https://developer.salesforce.com/docs/platform/apex-ref/references/identitytype/apex-enum-datasource-identitytype.md), which determines which set of credentials to use to access the external system.

-   **[protocol](#protocol)**  


    The type of protocol that’s used to authenticate to the external system.

-   **[repository](#repository)**  


    Reserved for future use.

-   **[username](#username)**  


    The username for authenticating to the external system.


### certificateName

The name of the certificate for establishing each connection to the external system.

#### Signature

`public String certificateName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

The value comes from the external data source definition in Salesforce.

### endpoint

The URL of the external system.

#### Signature

`public String endpoint {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

The value comes from the external data source definition in Salesforce.

### oauthToken

The OAuth token that’s issued by the external system.

#### Signature

`public String oauthToken {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### password

The password for authenticating to the external system.

#### Signature

`public String password {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

The value depends on the `Identity Type` field of the external data source definition in Salesforce.

-   If `Identity Type` is set to `Named Principal`, the credentials come from the external data source definition.
-   If `Identity Type` is set to `Per User`:

    -   For queries and searches, the credentials are specific to the current user who invokes the query or search. The credentials come from the user’s authentication settings for the external system.
    -   For administrative connections, such as syncing the external system’s schema, the credentials come from the external data source definition.

### principalType

An instance of [DataSource.IdentityType](https://developer.salesforce.com/docs/platform/apex-ref/references/identitytype/apex-enum-datasource-identitytype.md), which determines which set of credentials to use to access the external system.

#### Signature

`public DataSource.IdentityType principalType {get; set;}`



#### Property Value

Type: [DataSource.IdentityType](https://developer.salesforce.com/docs/platform/apex-ref/references/identitytype/apex-enum-datasource-identitytype.md)

### protocol

The type of protocol that’s used to authenticate to the external system.

#### Signature

`public DataSource.AuthenticationProtocol protocol {get; set;}`



#### Property Value

Type: [DataSource.AuthenticationProtocol](https://developer.salesforce.com/docs/platform/apex-ref/references/authenticationprotocol/apex-enum-datasource-authenticationprotocol.md)

### repository

Reserved for future use.

#### Signature

`public String repository {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

Reserved for future use.

### username

The username for authenticating to the external system.

#### Signature

`public String username {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

The value depends on the `Identity Type` field of the external data source definition in Salesforce.

-   If `Identity Type` is set to `Named Principal`, the credentials come from the external data source definition.
-   If `Identity Type` is set to `Per User`:

    -   For queries and searches, the credentials are specific to the current user who invokes the query or search. The credentials come from the user’s authentication settings for the external system.
    -   For administrative connections, such as syncing the external system’s schema, the credentials come from the external data source definition.

