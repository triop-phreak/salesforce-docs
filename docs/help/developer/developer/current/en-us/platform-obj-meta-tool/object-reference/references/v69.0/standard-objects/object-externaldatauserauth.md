---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73feedefcd4adba9360eb0d9390bd6a6752bf26b628548017f4fa0fd642bb5a7
title: ExternalDataUserAuth
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-externaldatauserauth.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externaldatauserauth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c580aea190bdd37cdc1717f3853b0d3b4b97be1163d6fcc2373344e1448b0bb
products:
  - Salesforce Platform
---
# ExternalDataUserAuth

Stores authentication settings for a Salesforce user to access an external system. The external system must be defined in an external data source or a named credential that’s configured to use per-user authentication.

**note:** All credentials stored within this entity are encrypted under a framework that is consistent with other encryption frameworks on the platform. Salesforce encrypts your credentials by auto-creating org-specific keys. Credentials encrypted using the previous encryption scheme have been migrated to the new framework.

## Version

Introduced in API version 26.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AuthProviderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 29.0
- **Description:** Salesforce ID of the authentication provider, which defines the service that provides the login process and approves access to the external system.

Only users with the “Customize Application” and “Manage AuthProviders” permissions can view this field.

This is a relationship field.
- **Relationship name:** AuthProvider
- **Relationship type:** relationship
- **Refers to:** [AuthProvider](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authprovider.html)

### ExternalDataSourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Salesforce ID of the external data source or named credential that defines the external system.

This is a polymorphic relationship field.
- **Relationship name:** ExternalDataSource
- **Relationship type:** polymorphic
- **Refers to:** [ExternalDataSource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-externaldatasource.html), [NamedCredential](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-namedcredential.html)

### Password

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Password portion of the credentials for the Salesforce user to access the external system.

### Protocol

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies whether to use OAuth, password authentication, or no authentication when the user accesses the external system.

Additional authentication protocols are supported for the Amazon DynamoDB, Amazon Athena, Snowflake, GraphQL, and OData 4.01 external data sources.

- AwsSv4
- Basic
- Custom
- Jwt
- JwtExchange

### UserId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the Salesforce user who’s accessing the external system.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Username

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Username portion of the credentials for the Salesforce user to access the external system.

## Usage

These authentication settings enable a Salesforce user to access an external system. The external system is defined in Salesforce as one of the following.

- External data source—Provides access to external objects, whose data is stored outside the Salesforce organization.
- Named credential—Enables the user’s actions to trigger authenticated callouts to the endpoint that’s specified in the named credential.

If you grant users access to the external data source or named credential via permission sets or profiles, those users can manage their own authentication settings. See [Store Authentication Settings for External Systems](https://help.salesforce.com/s/articleView?id=platform.external_authentication.htm&type=5) in the Salesforce Help.

