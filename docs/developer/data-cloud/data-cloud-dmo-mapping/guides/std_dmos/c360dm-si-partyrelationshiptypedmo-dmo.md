---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e963fb2f868ea90dc98b649a9184cddf0f8b031c2c20e121273c8b85c94853d
title: Party Relationship Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partyrelationshiptypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyrelationshiptypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 926da0375508c64d6966c14b1b51e4e4c4d4d6d3c7e8fa5df4e6b880066f1e4b
products:
  - Data 360
---
# Party Relationship Type DMO

## Object Properties

**Object API Name:** `ssot__PartyRelationshipType__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelatedInverseRecordId** has a FOREIGNKEY relationship with the [Party Relationship Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyrelationshiptypedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_RelatedInverseRecordId](#kq_relatedinverserecordid)
- [PartyRole](#partyrole)
- [RelatedInverseRecordId](#relatedinverserecordid)
- [RelatedPartyRole](#relatedpartyrole)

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PartyRelationshipType record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_RelatedInverseRecordId

- **Field API Name:** `KQ_RelatedInverseRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedInverseRecordId

### PartyRole

- **Field API Name:** `ssot__PartyRole__c`
- **Data Type:** TEXT
- **Description:** What is the first party role this relation involves.

### RelatedInverseRecordId

- **Field API Name:** `ssot__RelatedInverseRecordId__c`
- **Data Type:** TEXT
- **Description:** Reference to the record that specifies the inverse roles.

### RelatedPartyRole

- **Field API Name:** `ssot__RelatedPartyRole__c`
- **Data Type:** TEXT
- **Description:** What is the secondary party role this relation involves.
