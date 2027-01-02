---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e757570244c223c43ee3972d3f84028203d8958a043003e0b0a98444e83b2bde
title: LoginIp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-loginip.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-loginip.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce948459cbdad934eaaa0c0f059f001eddb9b91e4bea91e398056a1e7ca0fdcf
products:
  - Salesforce Platform
---
# LoginIp

Represents a validated IP address.

## Supported Calls

`describeSObjects()`, `delete()`, `query()`, `retrieve()`

## Fields

### ChallengeMethod

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 29.0
- **Description:** The challenge method used to confirm the user’s identity. Possible values include the following.
- **Possible values:**
  - **Email** — Email
  - **SMS** — SMS
  - **TOTP_CHOICE** — TOTP_CHOICE
  - **TOTP_ONLY** — TOTP_ONLY

### ChallengeSentDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time that the user was authenticated.

### IsAuthenticated

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If `true`, the user has already been authenticated.
- **Default value:** false

### SourceIp

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The IP address the user logged in from.

### UsersId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the user associated with this item.

This is a relationship field.
- **Relationship name:** Users
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

At every login, the IP address of the login request is checked against the validated IP addresses using LoginIp. A match means the login IP address is a known IP address. If there’s no match, the address is unknown, and the user is asked to confirm their identity.

