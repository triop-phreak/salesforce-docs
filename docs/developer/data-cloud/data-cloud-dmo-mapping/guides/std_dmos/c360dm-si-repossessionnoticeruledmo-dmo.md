---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 780ef2798f3af471bfe89f831e5b2c2cb6f73ef29693d6eb53533fb3160ac40f
title: Repossession Notice Rule DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-repossessionnoticeruledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-repossessionnoticeruledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a99716249904a41a1b7d258bd50198517f3d1fa984271dba96d5f1c85e6afb00
products:
  - Data 360
---
# Repossession Notice Rule DMO

The configuration rule that determines when and what notices are issued, including the outstanding balance threshold and effective window.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `RepossessionNoticeRule_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedById](#createdbyid)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [JurisdictionCode](#jurisdictioncode)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [MinimumDelinquencyDayCount](#minimumdelinquencydaycount)
- [NoticeDeliveryChannelType](#noticedeliverychanneltype)
- [NoticeExpirationDayCount](#noticeexpirationdaycount)
- [NoticeType](#noticetype)
- [OutstandingBalanceAmt](#outstandingbalanceamt)
- [ProductType](#producttype)
- [RepossessionNoticeRuleName](#repossessionnoticerulename)
- [RepossessionReasonType](#repossessionreasontype)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedById

- **Field API Name:** `CreatedById__c`
- **Data Type:** TEXT
- **Description:** The user who created the record.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** An explanation of the rule's purpose, intended for administrators reviewing or maintaining the rule set.

### EffectiveEndDate

- **Field API Name:** `EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which this rule stops being active.

### EffectiveStartDate

- **Field API Name:** `EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which this rule becomes active.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### JurisdictionCode

- **Field API Name:** `JurisdictionCode__c`
- **Data Type:** TEXT
- **Description:** The state or regional jurisdiction whose law this rule implements.

### LastModifiedById

- **Field API Name:** `LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** The user who last modified the record.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was last modified.

### MinimumDelinquencyDayCount

- **Field API Name:** `MinimumDelinquencyDayCount__c`
- **Data Type:** DOUBLE
- **Description:** The minimum number of days an account must be past due for this rule to apply at the time of evaluation.

### NoticeDeliveryChannelType

- **Field API Name:** `NoticeDeliveryChannelType__c`
- **Data Type:** TEXT
- **Description:** The delivery channel required for the notice, such as certified mail or email.

### NoticeExpirationDayCount

- **Field API Name:** `NoticeExpirationDayCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of days after notice delivery until the milestone expires for the repossession notice rule.

### NoticeType

- **Field API Name:** `NoticeType__c`
- **Data Type:** TEXT
- **Description:** The type of legal notice this rule requires.

### OutstandingBalanceAmt

- **Field API Name:** `OutstandingBalanceAmt__c`
- **Data Type:** CURRENCY
- **Description:** The minimum outstanding balance an account must carry for this rule to apply at the time of evaluation.

### ProductType

- **Field API Name:** `ProductType__c`
- **Data Type:** TEXT
- **Description:** The type of financial product this rule applies to.

### RepossessionNoticeRuleName

- **Field API Name:** `RepossessionNoticeRuleName__c`
- **Data Type:** TEXT
- **Description:** The auto-generated record name for the repossession notice rule (autonumber format RNRULE-{000000000}).

### RepossessionReasonType

- **Field API Name:** `RepossessionReasonType__c`
- **Data Type:** TEXT
- **Description:** The purpose of the initiated repossession process, such as lease expiry, delinquency, or lapsed insurance coverage.
