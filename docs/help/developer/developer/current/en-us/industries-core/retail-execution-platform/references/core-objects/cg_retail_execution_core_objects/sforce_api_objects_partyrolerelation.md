---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a28ba8d3ed3b5502231f5119d84b29088b0be5059a383a4e24040d9f857e2354
title: PartyRoleRelation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_partyrolerelation.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_partyrolerelation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1914c36f6ca78a12c6eb4699f9af8584302c26818392497952bfa5b893734dce
products:
  - Consumer Goods
---
# PartyRoleRelation

Represents information about the type of relationship between the participants in a group or household.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed this record or list view.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Name of the party role relationship.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the owner of this object. This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### RelatedInverseRecordId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The record that specifies the inverse relationship between the roles. This field is a relationship field.

**Relationship Name:** RelatedInverseRecord

**Relationship Type:** Lookup

**Refers To:** PartyRoleRelation

### RelatedRoleName

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The role that's related to another role in the relationship.

### RelationshipObjectName

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The object that's associated with the relationship. Possible values are: Account_Account_Relationship —Account Account Relationship Contact_Contact_Relationship —Contact Contact Relationship. The default value is Account_Account_Relationship .

Possible values are:

-   `Account_Account_Relationship`
-   `Contact_Contact_Relationship`

### RoleName

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The name of the role in the relationship.

### RoleRelationshipType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Defines the business relationship or role of the related account. Determines how the accounts interact for billing, delivery, payment, or distribution purposes.

Possible values are:

-   `BillToBillingAddress`
-   `DeliveryRecipientShippingAddress`
-   `PayeePaymentRecipient`
-   `PayerPaymentSource`
-   `SubAccount`
-   `TradeOrgHierarchy`
-   `WholesalerDistributionPartner`

### ShouldCreaInversRoleAuto

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort

**Description:** Indicates whether a role record should be created automatically for the relationship (true) or not (false). The default value is false .

### UniqueConstraintFormula

**Type:** string

**Properties:** Filter, Group, Nillable, Sort

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[PartyRoleRelationHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[PartyRoleRelationOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[PartyRoleRelationShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
