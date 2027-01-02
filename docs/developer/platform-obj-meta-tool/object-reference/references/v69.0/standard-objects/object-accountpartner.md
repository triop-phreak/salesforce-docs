---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bc990ff75207ba42b404e023b9bc6e9ad5d4435728fdaed1d13e114f73bf106
title: AccountPartner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-accountpartner.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountpartner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 473a0dfa6b535ddb96093b72639945a8284a48114e18bf05ad04c2f20400093e
products:
  - Salesforce Platform
---

# AccountPartner

This object represents a partner relationship between two Account records. An AccountPartner record is created automatically when a Partner record is created for a partner relationship between two accounts. An AccountPartner record is also created automatically between an account and an opportunity’s account when a Partner record is created between an account and an opportunity.

## Version

Introduced in API version 7.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Customer Portal users can't access this object.

## Fields

### AccountFromId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the main Account in the partner relationship.

This is a relationship field.
- **Relationship name:** AccountFrom
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### AccountToId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the partner Account in the partner relationship.

This is a relationship field.
- **Relationship name:** AccountTo
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### IsPrimary

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the AccountPartner is the primary partner of an opportunity (`true`). When there are no corresponding Opportunity Partner records, the value is `false`.
- **Default value:** false

### OpportunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the opportunity in a partner relationship.

This is a relationship field.
- **Relationship name:** Opportunity
- **Relationship type:** relationship
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### ReversePartnerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 12.0
- **Description:** ID of the reciprocal AccountPartner record in a partner relationship.
- **Relationship name:** ReversePartner
- **Relationship type:** relationship
- **Refers to:** [AccountPartner](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountpartner.html)

### Role

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The UserRole that the partner Account has on the main Account. For example, `Consultant` or `Distributor`.

## Creating an Account-Account Partner Relationship

When you create a partner relationship between two accounts (when you create a Partner record and specify the `AccountFromId`), the API automatically creates two AccountPartner records, one for the forward relationship and one for the reverse. For example, if you create a Partner relationship with “Acme, Inc.” as the `AccountFromId` and “Acme Consulting” as the `AccountToId`, the API automatically creates two AccountPartner records:

- The forward relationship AccountPartner with “Acme, Inc.” as the `AccountFromId` and “Acme Consulting” as the `AccountToId`.
- The reverse relationship AccountPartner with “Acme Consulting” as the `AccountFromId` and “Acme, Inc.” as the `AccountToId`.
- The value of the Role field in the reverse relationship AccountPartner is set to the PartnerRole record `ReverseRole` value associated with the value of the `Role` field in the forward relationship AccountPartner.

This mapping allows the API to manage the records and their relationships efficiently.

