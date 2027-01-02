---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0a542e11b992b56a32fe4893cf280ae4fc59d91c6a195efc9a681b202ed339d
title: Account Relationship DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-accountrelationshipdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountrelationshipdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cbf54784b83974912a058d7b06f0ceef22b1413a98bea3281b856ed666706601
products:
  - Data 360
---
# Account Relationship DMO

## Object Properties

**Object API Name:** `ssot__AccountRelationship__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **RelatedAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PartyRelationshipTypeId** has a FOREIGNKEY relationship with the [Party Relationship Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyrelationshiptypedmo-dmo.md) `Id` field.
- **RelatedInverseRecordId** has a FOREIGNKEY relationship with the [Account Relationship DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountrelationshipdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AccountRelationshipRole](#accountrelationshiprole)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [HierarchyType](#hierarchytype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsPrimaryRelationship](#isprimaryrelationship)
- [IsSelfRelationship](#isselfrelationship)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PartyRelationshipTypeId](#partyrelationshiptypeid)
- [RelatedAccountId](#relatedaccountid)
- [RelatedInverseRecordId](#relatedinverserecordid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The first of two Accounts that are associated via Account Relationship.

### AccountRelationshipRole

- **Field API Name:** `ssot__AccountRelationshipRole__c`
- **Data Type:** TEXT
- **Description:** Reason for associating two accounts via Account Relationship. Possible values include Implementation Partner and Sales Partner.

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

### EffectiveEndDate

- **Field API Name:** `ssot__EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date until which the Account Relationship is active.

### EffectiveStartDate

- **Field API Name:** `ssot__EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from which the Account Relationship is active.

### HierarchyType

- **Field API Name:** `ssot__HierarchyType__c`
- **Data Type:** TEXT
- **Description:** The hierarchy between related accounts. For example, an account is related to another account as a parent, peer, or child.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AccountRelationship record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** Whether the relationship is active (true) or not (false). The default value is true.

### IsPrimaryRelationship

- **Field API Name:** `ssot__IsPrimaryRelationship__c`
- **Data Type:** TEXT
- **Description:** Whether the relationship is a primary relationship in a given role. Account can have multiple Bill To accounts, but only one is the Primary Bill To account.

### IsSelfRelationship

- **Field API Name:** `ssot__IsSelfRelationship__c`
- **Data Type:** TEXT
- **Description:** Whether the relationship is a self-relationship. For example, if the account is Bill To to itself, this checkbox is selected.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the account relationship.

### PartyRelationshipTypeId

- **Field API Name:** `ssot__PartyRelationshipTypeId__c`
- **Data Type:** TEXT
- **Description:** Reference to the party relationship type that indicates the role played by each Account in this relation.

### RelatedAccountId

- **Field API Name:** `ssot__RelatedAccountId__c`
- **Data Type:** TEXT
- **Description:** The second of two accounts associated via Account Relationship.

### RelatedInverseRecordId

- **Field API Name:** `ssot__RelatedInverseRecordId__c`
- **Data Type:** TEXT
- **Description:** The record that specifies the inverse relationship between the accounts.
