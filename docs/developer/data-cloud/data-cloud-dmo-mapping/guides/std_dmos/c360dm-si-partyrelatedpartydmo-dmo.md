---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7c3cc41451014f9bebdda42e6b61022bd4ede55845b9c4791952f66bf1a981f
title: Party Related Party DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partyrelatedpartydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyrelatedpartydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 361e9e97e38984bf88dada0d5249f0f25ad584044306900c6e3a1749cb703aa0
products:
  - Data 360
---
# Party Related Party DMO

## Object Properties

**Object API Name:** `ssot__PartyRelatedParty__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PartyRelationshipTypeId** has a FOREIGNKEY relationship with the [Party Relationship Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyrelationshiptypedmo-dmo.md) `Id` field.
- **RelatedPartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.
- **PartyId** has a FOREIGNKEY relationship with the [Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partydmo-dmo.md) `Id` field.
- **RelatedInverseRecordId** has a FOREIGNKEY relationship with the [Party Related Party DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyrelatedpartydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeclarationType](#declarationtype)
- [HierarchyType](#hierarchytype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsDirect](#isdirect)
- [IsIncludedInGroup](#isincludedingroup)
- [IsPrimaryGroup](#isprimarygroup)
- [IsPrimaryMember](#isprimarymember)
- [IsPrimaryRelationship](#isprimaryrelationship)
- [IsSelfRelationship](#isselfrelationship)
- [IsShareholder](#isshareholder)
- [KQ_Id](#kq_id)
- [KQ_PartyId](#kq_partyid)
- [KQ_PartyRelationshipTypeId](#kq_partyrelationshiptypeid)
- [KQ_RelatedInverseRecordId](#kq_relatedinverserecordid)
- [KQ_RelatedPartyId](#kq_relatedpartyid)
- [Name](#name)
- [PartyId](#partyid)
- [PartyRelationshipTypeId](#partyrelationshiptypeid)
- [RelatedFromDate](#relatedfromdate)
- [RelatedInverseRecordId](#relatedinverserecordid)
- [RelatedPartyId](#relatedpartyid)
- [RelatedToDate](#relatedtodate)
- [ShareholderHierarchyLevel](#shareholderhierarchylevel)
- [ShareholderHierarchyRole](#shareholderhierarchyrole)
- [ShareholderType](#shareholdertype)
- [TotalSharePercent](#totalsharepercent)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeclarationType

- **Field API Name:** `ssot__DeclarationType__c`
- **Data Type:** TEXT
- **Description:** The formal manner or approach used to officially state the stakeholder's role or position.

### HierarchyType

- **Field API Name:** `ssot__HierarchyType__c`
- **Data Type:** TEXT
- **Description:** The hierarchy between accounts that are related. For example, an account is related to another account as a parent, peer, or child.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PartyRelatedParty record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indiactes if the relation is active.

### IsDirect

- **Field API Name:** `ssot__IsDirect__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the party is directly related to the account.

### IsIncludedInGroup

- **Field API Name:** `ssot__IsIncludedInGroup__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the member is included in the group or not.

### IsPrimaryGroup

- **Field API Name:** `ssot__IsPrimaryGroup__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the group is a primary group for the member (yes) or not (no).

### IsPrimaryMember

- **Field API Name:** `ssot__IsPrimaryMember__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the member is a primary party of a group (true) or not (false).

### IsPrimaryRelationship

- **Field API Name:** `ssot__IsPrimaryRelationship__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the relationship is a primary relationship in given role, Account can have multiple Bill To account but one of them is Primary Bill To account.

### IsSelfRelationship

- **Field API Name:** `ssot__IsSelfRelationship__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the relationship is a self-relationship. For example, If the account is bill-to to itself, then this checkbox is used.

### IsShareholder

- **Field API Name:** `ssot__IsShareholder__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the stakeholder is a shareholder (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PartyId

- **Field API Name:** `KQ_PartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyId

### KQ_PartyRelationshipTypeId

- **Field API Name:** `KQ_PartyRelationshipTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyRelationshipTypeId

### KQ_RelatedInverseRecordId

- **Field API Name:** `KQ_RelatedInverseRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedInverseRecordId

### KQ_RelatedPartyId

- **Field API Name:** `KQ_RelatedPartyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedPartyId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the account account relationship.

### PartyId

- **Field API Name:** `ssot__PartyId__c`
- **Data Type:** TEXT
- **Description:** What is the first party this relation involves.

### PartyRelationshipTypeId

- **Field API Name:** `ssot__PartyRelationshipTypeId__c`
- **Data Type:** TEXT
- **Description:** Required. This is a One to One (1:1) relationship field. PartyRelatedParties is the relationship name and Party Relationship Type is the referenced object. Maximum size is 36 characters.

### RelatedFromDate

- **Field API Name:** `ssot__RelatedFromDate__c`
- **Data Type:** DATEONLY
- **Description:** Date when affiliation starts.

### RelatedInverseRecordId

- **Field API Name:** `ssot__RelatedInverseRecordId__c`
- **Data Type:** TEXT
- **Description:** Reference to the record that specifies the inverse relationship between the parties.

### RelatedPartyId

- **Field API Name:** `ssot__RelatedPartyId__c`
- **Data Type:** TEXT
- **Description:** What is the secondary party this relation involves.

### RelatedToDate

- **Field API Name:** `ssot__RelatedToDate__c`
- **Data Type:** DATEONLY
- **Description:** Date when affiliation ends.

### ShareholderHierarchyLevel

- **Field API Name:** `ssot__ShareholderHierarchyLevel__c`
- **Data Type:** DOUBLE
- **Description:** The hierarchical level between the account and the intermediate shareholder. The shareholder hierarchy level is applicable only to an intermediate share holder.

### ShareholderHierarchyRole

- **Field API Name:** `ssot__ShareholderHierarchyRole__c`
- **Data Type:** TEXT
- **Description:** The shareholder's ownership type.

### ShareholderType

- **Field API Name:** `ssot__ShareholderType__c`
- **Data Type:** TEXT
- **Description:** The type of the shareholder.

### TotalSharePercent

- **Field API Name:** `ssot__TotalSharePercent__c`
- **Data Type:** DOUBLE
- **Description:** The total percentage of shares owned by the stakeholder, combining both direct and indirect ownership.
