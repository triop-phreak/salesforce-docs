---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87524f8f106468647372b02f799d604ada05435c938f7d1d5c65e96037747d82
title: Gift Commitment Change Attribution Log DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-giftcmtchangeattrlogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftcmtchangeattrlogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3445acea5e19d3c7e3e78a8d4c574c7345bfd3bff60b2741f2d1fbe59d1fbb8
products:
  - Data 360
---
# Gift Commitment Change Attribution Log DMO

## Object Properties

**Object API Name:** `ssot__GiftCmtChangeAttrLog__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **GiftCommitmentScheduleId** has a FOREIGNKEY relationship with the [Gift Commitment Schedule DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftcommitmentscheduledmo-dmo.md) `Id` field.
- **GiftCommitmentId** has a FOREIGNKEY relationship with the [Gift Commitment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-giftcommitmentdmo-dmo.md) `Id` field.
- **OutreachSourceCodeId** has a FOREIGNKEY relationship with the [Outreach Source Code DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-outreachsourcecodedmo-dmo.md) `Id` field.
- **CampaignId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.


## Fields

- [CampaignId](#campaignid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ChangePerDayAmount](#changeperdayamount)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveDate](#effectivedate)
- [GiftCmtChangeStatus](#giftcmtchangestatus)
- [GiftCmtChangeType](#giftcmtchangetype)
- [GiftCommitmentId](#giftcommitmentid)
- [GiftCommitmentScheduleId](#giftcommitmentscheduleid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CampaignId](#kq_campaignid)
- [KQ_GiftCommitmentId](#kq_giftcommitmentid)
- [KQ_GiftCommitmentScheduleId](#kq_giftcommitmentscheduleid)
- [KQ_Id](#kq_id)
- [KQ_OutreachSourceCodeId](#kq_outreachsourcecodeid)
- [Name](#name)
- [OutreachSourceCodeId](#outreachsourcecodeid)

### CampaignId

- **Field API Name:** `ssot__CampaignId__c`
- **Data Type:** TEXT
- **Description:** The campaign associated with this commitment.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ChangePerDayAmount

- **Field API Name:** `ssot__ChangePerDayAmount__c`
- **Data Type:** DOUBLE
- **Description:** The change in amount of the commitment converted to amount per day.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EffectiveDate

- **Field API Name:** `ssot__EffectiveDate__c`
- **Data Type:** DATEONLY
- **Description:** The effective date for the commitment change.

### GiftCmtChangeStatus

- **Field API Name:** `ssot__GiftCmtChangeStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the change to the commitment.

### GiftCmtChangeType

- **Field API Name:** `ssot__GiftCmtChangeType__c`
- **Data Type:** TEXT
- **Description:** The type of change to the commitment.

### GiftCommitmentId

- **Field API Name:** `ssot__GiftCommitmentId__c`
- **Data Type:** TEXT
- **Description:** The commitment associated with this gift commitment schedule.

### GiftCommitmentScheduleId

- **Field API Name:** `ssot__GiftCommitmentScheduleId__c`
- **Data Type:** TEXT
- **Description:** The commitment schedule assiociated with the gift commitment change attribution log.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this GiftCmtChangeAttrLog record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CampaignId

- **Field API Name:** `KQ_CampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CampaignId

### KQ_GiftCommitmentId

- **Field API Name:** `KQ_GiftCommitmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GiftCommitmentId

### KQ_GiftCommitmentScheduleId

- **Field API Name:** `KQ_GiftCommitmentScheduleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for GiftCommitmentScheduleId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OutreachSourceCodeId

- **Field API Name:** `KQ_OutreachSourceCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OutreachSourceCodeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the gift commitment schedule.

### OutreachSourceCodeId

- **Field API Name:** `ssot__OutreachSourceCodeId__c`
- **Data Type:** TEXT
- **Description:** The outreach source code associated with this gift commitment attribution change log.
