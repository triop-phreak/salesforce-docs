---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e34ca952c5095b71a2d51d8330840f72127e6043e171bfbb1b5251c0d166573
title: Loyalty Tier Group DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-loyaltytiergroupdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltytiergroupdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0324587be69c8dd81f55f9471a924ca1456cc2eadb2fe2d3f40276ed9ea1ff2
products:
  - Data 360
---
# Loyalty Tier Group DMO

Loyalty Programs may have multiple sets of benefit tiers organized into groups aligned to their objectives, for example Lifetime, Marketing and REgular

## Object Properties

**Object API Name:** `ssot__LoyaltyTierGroup__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LoyaltyProgramId** has a FOREIGNKEY relationship with the [Loyalty Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-loyaltyprogramdmo-dmo.md) `Id` field.


## Fields

- [Category](#category)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EndDateTime](#enddatetime)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [IsExtendedToEndOfMonth](#isextendedtoendofmonth)
- [IsHiddenToMembers](#ishiddentomembers)
- [IsPrimary](#isprimary)
- [KQ_Id](#kq_id)
- [KQ_LoyaltyProgramId](#kq_loyaltyprogramid)
- [LastModifiedDate](#lastmodifieddate)
- [LoyaltyProgramId](#loyaltyprogramid)
- [LoyaltyTierModelId](#loyaltytiermodelid)
- [Name](#name)
- [QualifyingPointsResetDate](#qualifyingpointsresetdate)
- [QualifyingPointsResetFrequencyNumber](#qualifyingpointsresetfrequencynumber)
- [QualifyingPointsResetPeriodUOM](#qualifyingpointsresetperioduom)
- [StartDateTime](#startdatetime)
- [TierPeriodTimeUOM](#tierperiodtimeuom)
- [TierTimePeriodQuantity](#tiertimeperiodquantity)

### Category

- **Field API Name:** `ssot__Category__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the category.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of a Loyalty Tier Group.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the end date time.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LoyaltyTierGroup record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** TEXT
- **Description:** True if this Loyalty Tier Group is currently active.

### IsExtendedToEndOfMonth

- **Field API Name:** `ssot__IsExtendedToEndOfMonth__c`
- **Data Type:** TEXT
- **Description:** True if expiration is extended to the last day of the month, otherwise the exact day.

### IsHiddenToMembers

- **Field API Name:** `ssot__IsHiddenToMembers__c`
- **Data Type:** TEXT
- **Description:** True if this Loyalty Tier Group is not visible to members of the loyalty program.

### IsPrimary

- **Field API Name:** `ssot__IsPrimary__c`
- **Data Type:** TEXT
- **Description:** True if this Loyalty Tier Group is the primary tier group for the Loyalty Program.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LoyaltyProgramId

- **Field API Name:** `KQ_LoyaltyProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LoyaltyProgramId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LoyaltyProgramId

- **Field API Name:** `ssot__LoyaltyProgramId__c`
- **Data Type:** TEXT
- **Description:** A marketing strategy designed to encourage customers to continue to shop at or use the services of a business associated with the program.

### LoyaltyTierModelId

- **Field API Name:** `ssot__LoyaltyTierModelId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Loyalty Tier Group.

### QualifyingPointsResetDate

- **Field API Name:** `ssot__QualifyingPointsResetDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the qualifying points reset date.

### QualifyingPointsResetFrequencyNumber

- **Field API Name:** `ssot__QualifyingPointsResetFrequencyNumber__c`
- **Data Type:** DOUBLE
- **Description:** How many units of the reset period unit of measure (, months) between qualifying point resets.

### QualifyingPointsResetPeriodUOM

- **Field API Name:** `ssot__QualifyingPointsResetPeriodUOM__c`
- **Data Type:** TEXT
- **Description:** The measure of time between resets of qualifying points, for example monthly or yearly.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the start date time.

### TierPeriodTimeUOM

- **Field API Name:** `ssot__TierPeriodTimeUOM__c`
- **Data Type:** TEXT
- **Description:** The measure of time between processing of tiers, for example monthly or yearly.

### TierTimePeriodQuantity

- **Field API Name:** `ssot__TierTimePeriodQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of time units that pass between processing of tiers within the Loyalty Tier Group.
