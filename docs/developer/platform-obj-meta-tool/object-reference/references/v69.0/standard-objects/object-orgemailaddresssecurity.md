---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc167048a1c7df8fea82ea91eaa4775b6f0e725f2ef539480fc84df024dbfd93
title: OrgEmailAddressSecurity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-orgemailaddresssecurity.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orgemailaddresssecurity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 638bc515094b426baf7ba692ede68c3f00ee2a62fc09420382cfd2c33e1130c2
products:
  - Salesforce Platform
---
# OrgEmailAddressSecurity

Defines the assignment of a user profile to an org-wide email address.

## Version

Introduced in API version 58.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Only authenticated users with the View Setup and Configuration permission can access this object.

## Fields

### OrgWideEmailAddressId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of an organization-wide email address.

This field is a relationship field.
- **Relationship name:** OrgWideEmailAddress
- **Relationship type:** relationship
- **Refers to:** [OrgWideEmailAddress](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orgwideemailaddress.html)

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The profile ID that’s allowed to use an organization-wide email address.

This field is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [Profile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profile.html)

## Usage

You can use this object with OrgWideEmailAddress and Profile objects to retrieve user profiles that have access to a specific org-wide email address. To find specific users, use the `ProfileId` field on the User object.

You can also retrieve the org-wide email addresses that a specific user can access. Note that any users assigned to those org-wide email addresses via permission set aren’t returned.

