---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c528595514e2a988bc93cebd3144476ce8b74792c73f124aafce63c4887154ec
title: Outreach Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-outreachsummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-outreachsummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6de6bb7e84b1d24ce380ebabce455c097c18af322d0bdc8de55b2a29b8268cbf
products:
  - Data 360
---
# Outreach Summary DMO

## Object Properties

**Object API Name:** `ssot__OutreachSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OutreachSourceCodeId** has a FOREIGNKEY relationship with the [Outreach Source Code DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-outreachsourcecodedmo-dmo.md) `Id` field.
- **CampaignId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.


## Fields

- [AverageGiftAmount](#averagegiftamount)
- [AverageOnetimeGiftAmount](#averageonetimegiftamount)
- [AverageRecurringGiftAmount](#averagerecurringgiftamount)
- [CampaignId](#campaignid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DonorCount](#donorcount)
- [GiftCount](#giftcount)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CampaignId](#kq_campaignid)
- [KQ_Id](#kq_id)
- [KQ_OutreachSourceCodeId](#kq_outreachsourcecodeid)
- [OnetimeDonorCount](#onetimedonorcount)
- [OutreachSourceCodeId](#outreachsourcecodeid)
- [RecurringDonorCount](#recurringdonorcount)
- [ResponseRate](#responserate)
- [TotalGiftTransactionAmount](#totalgifttransactionamount)
- [TotalOnetimeGiftAmount](#totalonetimegiftamount)
- [TotalRecurringGiftAmount](#totalrecurringgiftamount)

### AverageGiftAmount

- **Field API Name:** `ssot__AverageGiftAmount__c`
- **Data Type:** DOUBLE
- **Description:** The average amount of all gifts in response to this outreach source code or campaign.

### AverageOnetimeGiftAmount

- **Field API Name:** `ssot__AverageOnetimeGiftAmount__c`
- **Data Type:** DOUBLE
- **Description:** The average amount of all one-time, non-recurring gifts in response to this outreach source code or campaign.

### AverageRecurringGiftAmount

- **Field API Name:** `ssot__AverageRecurringGiftAmount__c`
- **Data Type:** DOUBLE
- **Description:** The average amount of all recurring gifts in response to this outreach source code or campaign.

### CampaignId

- **Field API Name:** `ssot__CampaignId__c`
- **Data Type:** TEXT
- **Description:** The campaign associated with this outreach gift summary.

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

### DonorCount

- **Field API Name:** `ssot__DonorCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of unique donors in response to this outreach source code or campaign.

### GiftCount

- **Field API Name:** `ssot__GiftCount__c`
- **Data Type:** DOUBLE
- **Description:** The total number of gifts in response to this outreach source code or campaign.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this OutreachSummary record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CampaignId

- **Field API Name:** `KQ_CampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CampaignId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OutreachSourceCodeId

- **Field API Name:** `KQ_OutreachSourceCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OutreachSourceCodeId

### OnetimeDonorCount

- **Field API Name:** `ssot__OnetimeDonorCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of contacts who gave a onetime, non-recurring donation in response to this outreach source code or campaign.

### OutreachSourceCodeId

- **Field API Name:** `ssot__OutreachSourceCodeId__c`
- **Data Type:** TEXT
- **Description:** The outreach source code associated with this outreach gift summary.

### RecurringDonorCount

- **Field API Name:** `ssot__RecurringDonorCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of contacts who gave a recurring donation in response to this outreach source code or campaign.

### ResponseRate

- **Field API Name:** `ssot__ResponseRate__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of responses received from donors in the outreach source code or campaign.

### TotalGiftTransactionAmount

- **Field API Name:** `ssot__TotalGiftTransactionAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of all paid gifts in response to this outreach source code or campaign.

### TotalOnetimeGiftAmount

- **Field API Name:** `ssot__TotalOnetimeGiftAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of all one-time gifts in response to this outreach source code or campaign.

### TotalRecurringGiftAmount

- **Field API Name:** `ssot__TotalRecurringGiftAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total amount of all recurring gifts in response to this outreach source code or campaign.
