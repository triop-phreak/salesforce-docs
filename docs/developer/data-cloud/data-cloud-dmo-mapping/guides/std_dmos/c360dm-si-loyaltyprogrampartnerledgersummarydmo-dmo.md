---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 228a207160ab87cc3f46deb7788d725eb475b1ceeef7d34c2b28322c54ceec83
title: Loyalty Program Partner Ledger Summary DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltyprogrampartnerledgersummarydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrampartnerledgersummarydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a4be52e993a8eeb278353ab034eb0d1e0bdbed5da078abc78e2f7472485e5e8
products:
  - Data 360
---
# Loyalty Program Partner Ledger Summary DMO

## Object Properties

**Object API Name:** `ssot__LoyaltyProgramPartnerLedgerSummary__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyProgramPartnerId** has a FOREIGNKEY relationship with the [Loyalty Program Partner DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrampartnerdmo-dmo.md) `Id` field.
- **LoyaltyPgmPtnrPrepaidPackId** has a FOREIGNKEY relationship with the [Loyalty Program Partner Prepaid Pack DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogrampartnerprepaidpackdmo-dmo.md) `Id` field.


## Fields

- [ActivityDate](#activitydate)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyPgmPtnrPrepaidPackId](#kq_loyaltypgmptnrprepaidpackid)
- [KQ_LoyaltyProgramPartnerId](#kq_loyaltyprogrampartnerid)
- [LoyaltyPartnerLedgerStatus](#loyaltypartnerledgerstatus)
- [LoyaltyPartnerLedgerType](#loyaltypartnerledgertype)
- [LoyaltyPgmPtnrPrepaidPackId](#loyaltypgmptnrprepaidpackid)
- [LoyaltyProgramPartnerId](#loyaltyprogrampartnerid)
- [Name](#name)
- [TotalPointsNumber](#totalpointsnumber)

### ActivityDate

- **Field API Name:** `ssot__ActivityDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the activity date.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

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
- **Description:** Required. A unique, system-generated identifier for this LoyaltyProgramPartnerLedgerSummary record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyPgmPtnrPrepaidPackId

- **Field API Name:** `KQ_LoyaltyPgmPtnrPrepaidPackId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyPgmPtnrPrepaidPackId

### KQ_LoyaltyProgramPartnerId

- **Field API Name:** `KQ_LoyaltyProgramPartnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramPartnerId

### LoyaltyPartnerLedgerStatus

- **Field API Name:** `ssot__LoyaltyPartnerLedgerStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the loyalty program partner ledger.

### LoyaltyPartnerLedgerType

- **Field API Name:** `ssot__LoyaltyPartnerLedgerType__c`
- **Data Type:** TEXT
- **Description:** The type of the loyalty program partner ledger.

### LoyaltyPgmPtnrPrepaidPackId

- **Field API Name:** `ssot__LoyaltyPgmPtnrPrepaidPackId__c`
- **Data Type:** TEXT
- **Description:** The loyalty program partner prepaid pack associated with the loyalty program partner ledger.

### LoyaltyProgramPartnerId

- **Field API Name:** `ssot__LoyaltyProgramPartnerId__c`
- **Data Type:** TEXT
- **Description:** The loyalty program partner associated with the loyalty program partner ledger.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Loyalty Program Partner Ledger Summary.

### TotalPointsNumber

- **Field API Name:** `ssot__TotalPointsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of points debited from or credited to the associated loyalty program partner's prepaid pack.
