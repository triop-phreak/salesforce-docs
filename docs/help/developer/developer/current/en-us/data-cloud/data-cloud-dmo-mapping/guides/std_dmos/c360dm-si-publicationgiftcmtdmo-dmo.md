---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16f9a52147540d998c0bbadea6364074f85a977f7ff326cf2de87bebbe4fab86
title: Publication Gift Cmt DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-publicationgiftcmtdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-publicationgiftcmtdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29ce8f0646322058914d163b0a4061ec1ce5d93d0fef4c99092f2f93e5351289
products:
  - Data 360
---
# Publication Gift Cmt DMO

Represents a junction between a publication and a gift commitment that contributes to the funding of the underlying research.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__PublicationGiftCmtDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PublicationId** has a FOREIGNKEY relationship with the [Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-publicationdmo-dmo.md) `Id` field.
- **GiftCommitmentId** has a FOREIGNKEY relationship with the [Gift Commitment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftcommitmentdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [GiftCommitmentId](#giftcommitmentid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_GiftCommitmentId](#kq_giftcommitmentid)
- [KQ_Id](#kq_id)
- [KQ_PublicationId](#kq_publicationid)
- [PublicationGiftCmtName](#publicationgiftcmtname)
- [PublicationId](#publicationid)

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `std__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `std__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### GiftCommitmentId

- **Field API Name:** `std__GiftCommitmentId__c`
- **Data Type:** TEXT
- **Description:** The gift commitment associated with the publication gift commitment.

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_GiftCommitmentId

- **Field API Name:** `std__KQ_GiftCommitmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `std__KQ_Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_PublicationId

- **Field API Name:** `std__KQ_PublicationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PublicationGiftCmtName

- **Field API Name:** `std__PublicationGiftCmtName__c`
- **Data Type:** TEXT
- **Description:** The name of the publication gift commitment.

### PublicationId

- **Field API Name:** `std__PublicationId__c`
- **Data Type:** TEXT
- **Description:** The publication associated with the publication gift commitment.
