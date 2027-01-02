---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1279e0e5eb8beee3dcbee3e607a60dedd999a6e2b9b6f5b47328288d8dda981a
title: OpportunityPartner
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-opportunitypartner.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitypartner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5559226ecfae13471f96636276876c3b105244beab3c08efc91a6114035262b0
products:
  - Salesforce Platform
---
# OpportunityPartner

This object represents a partner relationship between an Account and an Opportunity. An OpportunityPartner record is created automatically when a Partner record is created for a partner relationship between an account and an opportunity.

## Version

Introduced in API version 7.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Customer Portal users can't access this object.

## Fields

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
- **Description:** Indicates whether the account is the opportunity’s primary partner (`true`) or not (`false`). Label is **Primary**.
- **Default value:** false

### OpportunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the Opportunity that is in the partner relationship.

This is a relationship field.
- **Relationship name:** Opportunity
- **Relationship type:** relationship
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### ReversePartnerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 12.0
- **Description:** ID of the reciprocal OpportunityPartner record in a partner relationship.
- **Relationship name:** ReversePartner
- **Relationship type:** relationship
- **Refers to:** [OpportunityPartner](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitypartner.html)

### Role

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The UserRole that the Account has on the Opportunity. For example, `Reseller` or `Manufacturer`.

## Creating an Account-Opportunity Partner Relationship

When you create a partner relationship between an account and an opportunity (when you create a Partner record and specify the `OpportunityId` field), the API automatically creates two OpportunityPartner records, one for the forward relationship and one for the reverse.

- The value of the Partner field `AccountToId` maps to the value of the OpportunityPartner field `AccountToId`.
- The values of the `OpportunityId`, `Role`, and `IsPrimary` fields in both the Partner and OpportunityParnter records are the same.
- If you set the `IsPrimary` value to 1 (`true`) upon insert of a new OpportunityPartner, the `IsPrimary` value is automatically set to 0 (`false`) for any existing primary partners for that opportunity.

This mapping allows the API to manage the records and their relationships efficiently.

