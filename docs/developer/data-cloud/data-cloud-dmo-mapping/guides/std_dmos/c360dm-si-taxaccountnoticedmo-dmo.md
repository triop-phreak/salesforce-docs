---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8db29e0fb9a9415978b3849490e6c5cc2a67d841b86a6282068f59397880b6cf
title: Tax Account Notice DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-taxaccountnoticedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxaccountnoticedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c451c3bb69ba7fb4b4b366fee02f5a8a65bb6901358061265ce9b12dc8129a25
products:
  - Data 360
---
# Tax Account Notice DMO

A notice issued to a taxpayer by a tax authority regarding a tax account, filing, or assessment. For example, an underreported-income notice (CP2000), a balance-due notice (CP14), or an intimation (143(1)).

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `TaxAccountNotice_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 266 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TaxNoticeCodeId** has a FOREIGNKEY relationship with the [Tax Notice Code DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxnoticecodedmo-dmo.md) `Id` field.
- **TaxAccountId** has a FOREIGNKEY relationship with the [Tax Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxaccountdmo-dmo.md) `Id` field.
- **TaxFilingId** has a FOREIGNKEY relationship with the [Tax Filing DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxfilingdmo-dmo.md) `Id` field.
- **TaxFilingAssessmentId** has a FOREIGNKEY relationship with the [Tax Filing Assessment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxfilingassessmentdmo-dmo.md) `Id` field.
- **TaxTypePeriodId** has a FOREIGNKEY relationship with the [Tax Type Period DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxtypeperioddmo-dmo.md) `Id` field.
- **OriginalNoticeId** has a FOREIGNKEY relationship with the [Tax Account Notice DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxaccountnoticedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDateTime](#createddatetime)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IssueDate](#issuedate)
- [LanguageText](#languagetext)
- [LastModifiedDateTime](#lastmodifieddatetime)
- [NoticeBodyText](#noticebodytext)
- [NoticeDeliveryMethodText](#noticedeliverymethodtext)
- [OriginalNoticeId](#originalnoticeid)
- [ResolutionStatus](#resolutionstatus)
- [ResponseDueDate](#responseduedate)
- [TaxAccountId](#taxaccountid)
- [TaxAccountNoticeName](#taxaccountnoticename)
- [TaxFilingAssessmentId](#taxfilingassessmentid)
- [TaxFilingId](#taxfilingid)
- [TaxNoticeCodeId](#taxnoticecodeid)
- [TaxTypePeriodId](#taxtypeperiodid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDateTime

- **Field API Name:** `CreatedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when this record was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for this notice record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IssueDate

- **Field API Name:** `IssueDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the agency issued the notice, as printed on the notice.

### LanguageText

- **Field API Name:** `LanguageText__c`
- **Data Type:** TEXT
- **Description:** The content's language.

### LastModifiedDateTime

- **Field API Name:** `LastModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The timestamp when this record was last modified.

### NoticeBodyText

- **Field API Name:** `NoticeBodyText__c`
- **Data Type:** TEXT
- **Description:** A readable summary of the notice's contents.

### NoticeDeliveryMethodText

- **Field API Name:** `NoticeDeliveryMethodText__c`
- **Data Type:** TEXT
- **Description:** How the notice was delivered. Possible values are: Email, Letter, Portal.

### OriginalNoticeId

- **Field API Name:** `OriginalNoticeId__c`
- **Data Type:** TEXT
- **Description:** The original notice that this corrected version supersedes.

### ResolutionStatus

- **Field API Name:** `ResolutionStatus__c`
- **Data Type:** TEXT
- **Description:** The current status of the agency's handling of this notice, as reported by the agency: Issued / In_Progress / Resolved / No_Action_Required.

### ResponseDueDate

- **Field API Name:** `ResponseDueDate__c`
- **Data Type:** DATEONLY
- **Description:** The deadline for the taxpayer to respond to the notice. This field drives Overdue status if the deadline is exceeded.

### TaxAccountId

- **Field API Name:** `TaxAccountId__c`
- **Data Type:** TEXT
- **Description:** The tax account this notice was issued to.

### TaxAccountNoticeName

- **Field API Name:** `TaxAccountNoticeName__c`
- **Data Type:** TEXT
- **Description:** The display name of the tax account notice. The format is [NoticeCode] - [Subject excerpt].

### TaxFilingAssessmentId

- **Field API Name:** `TaxFilingAssessmentId__c`
- **Data Type:** TEXT
- **Description:** The tax assessment that issued or relates to this notice.

### TaxFilingId

- **Field API Name:** `TaxFilingId__c`
- **Data Type:** TEXT
- **Description:** The tax filing this notice applies to. This field is null for taxpayer-level notices, such as identity verifications.

### TaxNoticeCodeId

- **Field API Name:** `TaxNoticeCodeId__c`
- **Data Type:** TEXT
- **Description:** The notice type that classifies this notice, such as CP2000, CP14, or 143(1).

### TaxTypePeriodId

- **Field API Name:** `TaxTypePeriodId__c`
- **Data Type:** TEXT
- **Description:** The tax type period that this notice relates to.
