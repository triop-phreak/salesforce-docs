---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c69d28b1c95140e083d39e683bee5a6c44f46768c0857ee6b8ec85ba6388f9c
title: SelfServiceUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-selfserviceuser.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-selfserviceuser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e027ee363198c2fa48d96b0f7283860bba637e6330ea3e1364e961cec1ad8a5d
products:
  - Salesforce Platform
---
# SelfServiceUser

Represents a Contact who has been enabled to use your organization’s Self-Service portal, where he or she can obtain online support.

## Version

Introduced in API version 6.0.

## Supported Calls

`create()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Customer Portal users can't access this object.

## Fields

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. All Self-Service users must be associated with a Contact. The contact’s email should match the Self-Service user email. The contact must have a value in the `AccountId` field or an error occurs.
- **Relationship name:** Contact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### Email

- **Type:** email
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Make this the same as the email address for the Contact associated with this SelfServiceUser. Password resets and other system communication will be sent to this email address.

### FirstName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** First name of the Self-Service user.

### InformalName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the Self-Service user is allowed to log in to the Self-Service portal (`true`) or not (`false`). Note that there is no way to delete a Self-Service user. They can only be marked as inactive.
- **Default value:** false

### LanguageLocaleKey

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. This is a restricted picklist field. It is the primary language for the user. All on-screen text in the Self-Service portal is displayed in this language.

### LastLoginDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time when the Self-Service user last logged in.

### LastName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. Last name of the Self-Service user.

### LocaleSidKey

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. This is a restricted picklist field. The value of this field affects the formatting and parsing of values, especially numeric values, in the Self-Service portal. Values are two-letter codes that indicate language and sometimes language and country. The codes are based on ISO standards.

### MiddleName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Name

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Concatenation of `FirstName` and `LastName`. Limited to 203 characters, including whitespaces.

### Salutation

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Suffix

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### SuperUser

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this Self-Service user is a super user with additional access on his or her company's Self-Service portal (`true`) or not (`false`).
- **Default value:** false

### TimeZoneSidKey

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. This is a restricted picklist field. The time zone of a affects the offset used when displaying or entering times in the Self-Service portal.

### Username

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. This contains the name that a Self-Service user enters to log into the Self-Service portal. Value must be unique in your organization. If you try to create or update a user with a duplicate value, the operation is rejected and an error is returned.

## Usage

For security reasons, you can’t query Self-Service user passwords via the API or the user interface. However, the API allows you to set and reset Self-Service user passwords using the `setPassword()` and `resetPassword()` calls.

SelfServiceUser records created from the API don’t cause a notification email to be sent. If you want to notify the user, you must send them an email after creating the user.

