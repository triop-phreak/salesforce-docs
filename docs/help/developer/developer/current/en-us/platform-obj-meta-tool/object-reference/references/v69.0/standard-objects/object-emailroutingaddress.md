---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85c5cbbdd50a08b3260fa0da21fb5df6a434143aa3e6e557a003f7b1921df3c6
title: EmailRoutingAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-emailroutingaddress.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailroutingaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fff4b9b4253712921596baea0889f4dd673b83f900b8aab14fd242cac0ea3f57
products:
  - Salesforce Platform
---
# EmailRoutingAddress

An email address used for Email-to-Case. Email routing addresses store a unique email services address provided by Salesforce and configuration options for emails received by this address.

## Version

Introduced in API version 12.0.

## Supported Calls

`create()`, `describeSObjects()`, `delete()`, `update()`, `query()`, `retrieve()`, `upsert()`

## Special Access Rules
- To access this object, Email-to-Case must be enabled. Only admin users can access this object.

## Fields

### Address

- **Type:** email
- **Properties:** Create, Filter, Sort, Update
- **Description:** The email address to which your customers direct their questions. Emails are forwarded from this address.

### EmailServicesAddressId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A unique, Salesforce-generated email address. This field value is read-only and can't be modified. Emails are forwarded to this address.
- **Relationship name:** EmailServicesAddress
- **Relationship type:** relationship
- **Refers to:** [EmailServicesAddress](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailservicesaddress.html)

### PersonalName

- **Type:** string
- **Properties:** Create, Filter, Sort, Update
- **Description:** The display name of the EmailRoutingAddress. Maximum size is 300 characters.

