---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 341a90b6369bd5b5b5bf12844c258a811cfe0f5737fb04d54f244db078178a5e
title: OauthToken
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-oauthtoken.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-oauthtoken.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 501c86442e87f88830130a8d1c082e47254c1e85b59e94f7ef6a11b3d2b4be95
products:
  - Salesforce Platform
---
# OauthToken

Represents an OAuth access token for connected app authentication. Use this object to create a user interface for token management.

A connected app integrates an application with Salesforce using APIs. Connected apps use standard SAML and OAuth protocols to authenticate, provide single sign-on, and provide tokens for use with Salesforce APIs. In addition to standard OAuth capabilities, connected apps allow Salesforce admins to set various security policies and have explicit control over who can use the corresponding apps. Each time that a user grants access to an application, the application obtains a new access token.

## Version

Introduced in API version 32.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- Users with the Customize Application permission see all tokens for all users in the org. Otherwise, you see only your own tokens.
- If you try to use [Apex DML operations](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_dml_section.htm) and then query this object in the same call, you get an `UncommittedWork` error with this description.

A callout was unsuccessful because of pending uncommitted work related to a process, flow, or Apex operation. Commit or roll back the work, and then try again.
- To avoid this error, execute DML operations and queries in separate, asynchronous calls.

## Fields

### AccessToken

- **Type:** id
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The refresh token for authorization.

### AppMenuItemId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID for the App Picker menu item that’s associated with this OAuth token.

This is a relationship field.
- **Relationship name:** AppMenuItem
- **Relationship type:** relationship
- **Refers to:** [AppMenuItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-appmenuitem.html)

### AppName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The label for the connected app that’s associated with this OAuth token.

### DeleteToken

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** A token that can be used at the revoke OAuth token endpoint to remove this token.

### LastUsedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The most recent date when the OAuth token was used.

### RequestToken

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The authorization code that was used to request the corresponding AccessToken. With this authorization code, you can revoke the corresponding AccessToken by passing the DeleteToken.

### UseCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** How often the token has been used.

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The owner of the token.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

To delete an AccessToken, send a request to the revoke OAuth token endpoint with the DeleteToken as the parameter. For example, the URL `https://MyDomainName.my.salesforce.com/services/oauth2/revoke?token=(the Delete Token)` causes the deletion of the token.

In API version 34.0 and later, this object was enhanced to help manage high instance counts. A `query()` call returns up to 500 rows. A `queryMore()` call returns 500 more, up to 2,500 total. No more records are returned after 2,500. To make sure that you don’t miss any records, issue a `COUNT()` query in a SELECT clause for OauthToken. This query gives you the total number of records. If there are more than 2,500 records, use these options to manage your results.

- Divide queries by filtering on fields like `UserId` to return subsets of less than 2,500 records.
- Use [`OFFSET`](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_offset.htm) to get batches of 2,000 records. Start with an `OFFSET` of 0 and then increment by 2,000. If you use this option, we recommend that you also use [`LIMIT`](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_limit.htm) to limit each query to 2,000.
  > **Note:** The `OFFSET` clause is limited to 2,000 rows. Requesting an offset greater than 2,000 results in a NUMBER_OUTSIDE_VALID_RANGE error.
  For example, use an initial query with this structure.
  ```
  SELECT <desired fields> FROM OauthToken LIMIT 2000 OFFSET 0
  ```
  Then, run another query with an offset of 2,000.
  ```
  SELECT <desired fields> FROM OauthToken LIMIT 2000 OFFSET 2000
  ```
  Continue to increase the offset by 2,000 until you have results for all records.

