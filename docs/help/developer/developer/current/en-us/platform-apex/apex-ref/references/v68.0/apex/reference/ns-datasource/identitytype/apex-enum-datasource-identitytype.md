---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c75402eb1a89be4bc12b69ce177f35a553961990ca3b4afa2428b489f679c3c
title: IdentityType Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-datasource/identitytype/apex-enum-datasource-identitytype.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-datasource-identitytype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2868e17858ccc5ab681360d4449b509d95dd049cb5ff40ae5b1bc3b764021ab3
products:
  - Salesforce Platform
---

# IdentityType Enum

Determines which set of credentials is used to authenticate to the external system.

## Usage

The relevant credentials are passed to your [`DataSource.Connection`](https://developer.salesforce.com/docs/platform/apex-ref/references/connection/apex-class-datasource-connection.md) class.

## Enum Values

The following are the values of the `DataSource.IdentityType` enum.

|Value|Description|
|-----|-----------|
|`ANONYMOUS`|No credentials are used to authenticate to the external system.|
|`NAMED_USER`|The credentials in the external data source definition are used to authenticate to the external system, regardless of which user is accessing the external data from your organization.|
|`PER_USER`|For queries and searches, the credentials are specific to the current user who invokes the query or search. The credentials come from the user’s authentication settings for the external system.<br/>For administrative connections, such as syncing the external system’s schema, the credentials come from the external data source definition.|

