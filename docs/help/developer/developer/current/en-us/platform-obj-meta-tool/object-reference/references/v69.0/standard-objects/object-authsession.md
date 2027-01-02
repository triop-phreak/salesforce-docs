---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 899755703c8a1193ee34a3fab0be869cc9d07adc825c1906fe18444a82c98f00
title: AuthSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-authsession.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd2f192110cc3850ac75f4957c65c94972347cb37ffd5cacac4f4ee1dd697f5f
products:
  - Salesforce Platform
---

# AuthSession

The AuthSession object represents an individual user session in your organization.

## Version

Introduced in API version 29.0.

## Supported Calls

`delete()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- To access the AuthSession object, users must have the Manage Users permission.

## Fields

### IsAssociatedWithJwtAccessToken

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 64.0
- **Description:** If `true`, the session is associated with a JSON Web Token (JWT)-based access token.
- **Default value:** false

### IsCurrent

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 37.0
- **Description:** If `true`, the session is a member of the user’s current session family.
- **Default value:** false

### LoginGeoId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 34.0
- **Description:** The 18-character ID for the record of the geographic location of the user for a login event. Due to the nature of geolocation technology, the accuracy of geolocation fields (for example, country, city, postal code) can vary.

This is a relationship field.
- **Relationship name:** LoginGeo
- **Relationship type:** relationship
- **Refers to:** [LoginGeo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-logingeo.html)

### LoginHistoryId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 33.0
- **Description:** The 18-character ID for a successful login event. When a session is reused, Salesforce updates the `LoginHistoryId` with the value from the most recent login.

This is a relationship field.
- **Relationship name:** LoginHistory
- **Relationship type:** relationship
- **Refers to:** [LoginHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-loginhistory.html)

### LoginSubType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 67.0
- **Description:** The type of login flow used. For a list of values, see the `LoginSubType` field on the [LoginHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-loginhistory.md) object.

### LoginType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of login used to access the session. For a list of values, see the `LoginType` field on the [LoginHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-loginhistory.md) object.

### LogoutUrl

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 32.0
- **Description:** The page or view to display after users log out of an Experience Cloud site, or an org if they authenticated using SAML.

### NumSecondsValid

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The number of seconds before the session expires, starting from the last update time.

### ParentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 31.0
- **Description:** The 18-character ID for the parent session, if one exists (for example, if the current session is for a canvas app). If the current session doesn’t have a parent, this value is the current session’s own ID.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [AuthSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-authsession.html)

### SessionSecurityLevel

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Standard or High, depending upon the authentication method used.

### SessionType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of session. Common ones are UI, Content, API, and Visualforce.

For more information, see [User Session Types](https://help.salesforce.com/s/articleView?id=xcloud.security_session_types.htm&type=5) in the Object Reference Guide.

### SourceIp

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** IP address of the end user’s device from which the session started. This address can be an IPv4 or IPv6 address.

The `SourceIp` field doesn't support the `LIKE` [comparison operator](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_comparisonoperators.htm).

### UserType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The kind of user for this session. Types include Standard, Partner, Customer Portal Manager, High Volume Portal, and CSN Only.

### UsersId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The user’s Salesforce user ID.

This is a relationship field.
- **Relationship name:** Users
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

The AuthSession object exposes session data and enables read and delete operations on that data. For example, use this object to see who is signed in to your org. Or you can use this object to create a tool to delete a session, ending that user’s session. For a user, only their own sessions are available, while administrators can see all sessions.

You can’t change user sessions with this object. You can only read and delete them.

