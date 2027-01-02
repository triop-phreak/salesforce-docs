---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15ab8c7a0774261983a271db54237da24c37eea8809f4dd17cee791b41ad1f4a
title: EmailDomainFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-emaildomainfilter.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emaildomainfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1348f104af7ec13c4fd27be9f8a62c32685df6554aa7f5d9e6a2962ce715404c
products:
  - Salesforce Platform
---
# EmailDomainFilter

Represents a filter that determines whether an email relay is restricted to a specific list of domains.

## Version

Introduced in API version 43.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- You must have the “Email Administration,” “Customize Application,” and “View Setup” user permissions to use this object.
- You must create an email relay in Setup or through the [EmailRelay](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailrelay.md) object before you can use the `EmailDomainFilter` object.

## Fields

### EmailRelayId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the [EmailRelay](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailrelay.md) record.

This is a relationship field.
- **Relationship name:** EmailRelay
- **Relationship type:** relationship
- **Refers to:** [EmailRelay](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailrelay.html)

### FromDomain

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Restricts the email relay to send emails based on the sender domains (`FromDomain`) listed in this field. This field is optional, accepts a list of comma-separated values, and supports the wildcard character.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the email domain filter is active (`true`) or not (`false`). Use this field to enable or disable the email domain filter.

### PriorityNumber

- **Type:** int
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** Indicates the order in which the email domain filter is processed. Filters are evaluated in ascending order. The priority number must be unique. If this field is left blank, it is assigned the next available number and is processed last. Processing stops after the first matching filter is applied.

### ToDomain

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Restricts the email relay to send emails based on the recipient domains (`ToDomain`) listed in this field. This field is optional, accepts a list of comma-separated values, and supports the wildcard character.

## Usage

**tip:** If you also plan to activate Bounce Management and Email Compliance Management, confirm with your email admin that your company allows relaying email sent from Salesforce. For more information on bounce management, see [Configure Deliverability Settings for Emails Sent from Salesforce](https://help.salesforce.com/articleView?id=emailadmin_send_through_salesforce_configure_deliverability.htm).

