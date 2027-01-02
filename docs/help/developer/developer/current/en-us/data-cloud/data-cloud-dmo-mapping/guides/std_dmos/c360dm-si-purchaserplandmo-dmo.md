---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 928b51be26d5a65c693be726c0daa51b17f2cc53c0492c73600faf2dbe6cb6b0
title: Purchaser Plan DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-purchaserplandmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-purchaserplandmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48e26ffa73eae09cd67704fbb1917ddaed03528e3998fb787cfdc0a82424c3df
products:
  - Data 360
---
# Purchaser Plan DMO

## Object Properties

**Object API Name:** `ssot__PurchaserPlan__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PayerId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [Affiliation](#affiliation)
- [AffiliationServiceType](#affiliationservicetype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsVerifiable](#isverifiable)
- [KQ_Id](#kq_id)
- [KQ_PayerId](#kq_payerid)
- [Name](#name)
- [Notes](#notes)
- [PayerId](#payerid)
- [PlanNumberText](#plannumbertext)
- [PlanStatus](#planstatus)
- [PlanType](#plantype)
- [PurchaserPlanNoteText](#purchaserplannotetext)
- [ServiceTypeText](#servicetypetext)
- [SourceSystemModified](#sourcesystemmodified)
- [SourceSystemName](#sourcesystemname)

### Affiliation

- **Field API Name:** `ssot__Affiliation__c`
- **Data Type:** TEXT
- **Description:** <<NOT PRESENT ON SOAP DEV SITE OR MASTERSHeet.

### AffiliationServiceType

- **Field API Name:** `ssot__AffiliationServiceType__c`
- **Data Type:** TEXT
- **Description:** An affiliation to a government service, such as the army or navy.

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

### EffectiveFromDate

- **Field API Name:** `ssot__EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from which this purchaser plan is effective.

### EffectiveToDate

- **Field API Name:** `ssot__EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which this purchaser plan ceases to be effective.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PurchaserPlan record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsVerifiable

- **Field API Name:** `ssot__IsVerifiable__c`
- **Data Type:** BOOLEAN
- **Description:** Whether a benefits verification can be performed on this plan.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PayerId

- **Field API Name:** `KQ_PayerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PayerId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of this plan.

### Notes

- **Field API Name:** `ssot__Notes__c`
- **Data Type:** TEXT
- **Description:** <<NOT PRESENT ON SOAP DEV SITE OR MASTERSHeet.

### PayerId

- **Field API Name:** `ssot__PayerId__c`
- **Data Type:** TEXT
- **Description:** The organization Account that pays for the member plan.

### PlanNumberText

- **Field API Name:** `ssot__PlanNumberText__c`
- **Data Type:** TEXT
- **Description:** The plan's reference number.

### PlanStatus

- **Field API Name:** `ssot__PlanStatus__c`
- **Data Type:** TEXT
- **Description:** Whether the plan is active.

### PlanType

- **Field API Name:** `ssot__PlanType__c`
- **Data Type:** TEXT
- **Description:** The type of plan.

### PurchaserPlanNoteText

- **Field API Name:** `ssot__PurchaserPlanNoteText__c`
- **Data Type:** TEXT
- **Description:** Notes about this payer.

### ServiceTypeText

- **Field API Name:** `ssot__ServiceTypeText__c`
- **Data Type:** TEXT
- **Description:** The description of the service type offered by this plan.

### SourceSystemModified

- **Field API Name:** `ssot__SourceSystemModified__c`
- **Data Type:** DATETIME
- **Description:** The date on which this plan record was last changed on the source system.

### SourceSystemName

- **Field API Name:** `ssot__SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The name of the system this plan record came from.
