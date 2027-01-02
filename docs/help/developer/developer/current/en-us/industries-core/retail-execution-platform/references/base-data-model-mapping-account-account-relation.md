---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c190091086de5ed07aab6d7bd8abd332c4e820125ec92d6233895e59e448ebe
title: Account Account Relation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-account-account-relation.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-account-account-relation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38bdf93198b5d00ac6c34ec912c22b52b10c17718c8e81e7ddeebedad1f15d7b
products:
  - Consumer Goods
---
# Account Account Relation

To map the account hierarchy, see How to Map the Account Hierarchy.

This object contains only new fields. No fields carry over from the Base Data Model.

## New fields

|Field|Usage|Required for Functionality|
|---|---|---|
|`InternalOrganizationUnitId`|Limits relations to the sales organization of the sales representative.|Yes|
|`IsPrimaryRelationship`|Marks the main bill-to account, delivery recipient, or broker.||
|`AccountId`|References the parent side of the relation, for example the parent in a trade organization hierarchy or the customer whose recipient or broker the system looks up.|Yes|
|`EndDate`|Stores the end of the relation. The system shows only relations that have not yet ended.|Yes|
|`HierarchyType`|Stores the type of hierarchy. The system uses only parent relations for trade organization views.|Yes|
|`PartyRoleRelationId`|Links to the role that specifies the kind of relation, such as bill-to, delivery recipient, broker, or trade organization.|Yes|
|`RelatedAccountId`|References the other side of the relation, such as the child customer, recipient, or broker. The name and number of this account appear.|Yes|
|`StartDate`|Stores the start of the relation. The system shows only relations that have already started.|Yes|
|`IsActive`|Indicates whether the account is actively involved with the related account.|Yes|
