---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91414bdf6b697579c1d76af57f0a7641ba8050abf469d2ac2199a7a1927df437
title: CdpConnection Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-cdpconnection-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-cdpconnection-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b4847f1a03d9c03690ea13d7f0ac857b1dd60e64767e4d454605288bd9b8f37
products:
  - Salesforce Platform
---

# CdpConnection Class

Get database schemas for a Data 360 connection.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CdpConnection Methods

These methods are for `CdpConnection`. All methods are static.

-   **[getDatabaseSchemas(connectionId, getDatabaseSchemasInput)](#getdatabaseschemasconnectionid-getdatabaseschemasinput)**  


    Get a list of database schemas for a connection.


### `getDatabaseSchemas(connectionId, getDatabaseSchemasInput)`

Get a list of database schemas for a connection.

#### API Version

63.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ConnectionDbSchemaCollection getDatabaseSchemas(String connectionId, ConnectApi.ConnectionDbSchemaCollectionInputRepresentation getDatabaseSchemasInput)`



#### Parameters

- _connectionId_

    - : Type: String

      ID for the connection.

- _getDatabaseSchemasInput_

    - : Type: [`ConnectApi.ConnectionDbSchemaCollectionInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-connection-db-schema-collection.md)

      Input representation for a database schema collection.

#### Return Value

Type: [`ConnectApi.ConnectionDbSchemaCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-connection-db-schema-collection.md)

