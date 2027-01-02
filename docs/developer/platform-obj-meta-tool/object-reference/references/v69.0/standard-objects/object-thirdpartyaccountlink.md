---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12a70b5a65bcf6290755bd8a36ba79efc3ffd7a7167c1ac2e0e54adc33bed5ad
title: ThirdPartyAccountLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-thirdpartyaccountlink.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-thirdpartyaccountlink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dca07259b133ce43256797f38a85f835484d3bf7c7454e4d147c2ec5703f8b90
products:
  - Salesforce Platform
---
# ThirdPartyAccountLink

Represents the list of external users who authenticated using an authentication provider.

A list of third-party account links is generated when users of an organization authenticate using an external authentication provider. Use this object to list and revoke a given user's social sign-on connections (such as Facebook©).

## Version

Introduced in API version 32.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- If you try to use [Apex DML operations](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_dml_section.htm) and then query this object in the same call, you get an `UncommittedWork` error with this description.

A callout was unsuccessful because of pending uncommitted work related to a process, flow, or Apex operation. Commit or roll back the work, and then try again.
- To avoid this error, execute DML operations and queries in separate, asynchronous calls.

## Fields

### Handle

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The username in the third-party system.

### IsNotSsoUsable

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Support for single sign-on.

If `true`, the link can't be used for a single sign-on flow. It's only available OAuth access and refresh tokens.

### Provider

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The third-party account provider name.

### RemoteIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The unique ID for the user in the third-party system.

### SsoProviderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID associated with the `SsoProvider` value.

This is a relationship field.
- **Relationship name:** SsoProvider
- **Relationship type:** relationship
- **Refers to:** [AuthProvider](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authprovider.html)

### SsoProviderName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name associated with the AuthProvider of the third-party system, in case the user has no access to the provider foreign key (the `SsoProvider` value).

### ThirdPartyAccountLinkKey

- **Type:** id
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A concatenated string including the organization ID, the `SsoProviderId` value, the `SsoProvider` value, and the `RemoteIdentifier` value.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The Salesforce user associated with this third-party account link.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

Admins (with the Manage Users permission) querying this object can see all the links for all users in the organization. Without the Manage Users permission, users can only retrieve their own links. Users sometimes don't have access to the `SsoProvider` value (the foreign key). In this case, use the `SsoProviderName` to render the name of the provider for the associated link.

Use the Apex method `Auth.AuthToken.revokeAccess()` to revoke a link. To use this method, the `IsNotSsoUsable` field must be `false`.

To make the ThirdPartyAccountLink standard object writable for Salesforce admins, contact Salesforce Customer Support. With this feature, you can easily add or delete third-party account links using the API, but you can’t update existing account links.

In API version 34.0 and later, this object was enhanced to help manage high instance counts. A `query()` call returns up to 500 rows. A queryMore() call returns 500 more, up to 2,500 total. No more records are returned after 2,500. To make sure that you don’t miss any records, issue a `COUNT()` query in a SELECT clause for ThirdPartyAccountLink. This query gives you the total number of records. If there are more than 2,500 records, use these options to manage your results.

- Divide queries by filtering on fields like `UserId` to return subsets of less than 2,500 records.
- Use [`OFFSET`](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_offset.htm) to get batches of 2,000 records. Start with an `OFFSET` of 0 and then increment by 2,000. If you use this option, we recommend that you also use [`LIMIT`](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_limit.htm) to limit each query to 2,000.
  > **Note:** The `OFFSET` clause is limited to 2,000 rows. Requesting an offset greater than 2,000 results in a NUMBER_OUTSIDE_VALID_RANGE error.
  For example, use an initial query with this structure.
  ```
  SELECT <desired fields> FROM ThirdPartyAccountLink LIMIT 2000 OFFSET 0
  ```
  Then, run another query with an offset of 2,000.
  ```
  SELECT <desired fields> FROM ThirdPartyAccountLink LIMIT 2000 OFFSET 2000
  ```
  Continue to increase the offset by 2,000 until you have results for all records.

