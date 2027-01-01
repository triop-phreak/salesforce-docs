---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 4168fa329485872d2f114918a3148b0f0dbdec32cf28b9e6d68b6fcfba539131
title: ConnectApi.ConnectionDbSchemaCollectionInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_connection_db_schema_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_connection_db_schema_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f93c93321ad36cad84c12ccaf5276e765cd74358fdc028e632d5ae3b06d0da08
description: Represents the input for a database schema collection.
---
# ConnectApi.ConnectionDbSchemaCollectionInput

Represents the input for a database schema collection.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| advancedAttributes | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, String> | The database name and other connector-specific properties that are required to fetch a list of database schemas. | Required | 63.0 |

#### See Also

- [getDatabaseSchemas(connectionId, getDatabaseSchemasInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_CdpConnection_static_methods.htm#apex_ConnectAPI_CdpConnection_getDatabaseSchemas_1 "Get a list of database schemas for a connection.")