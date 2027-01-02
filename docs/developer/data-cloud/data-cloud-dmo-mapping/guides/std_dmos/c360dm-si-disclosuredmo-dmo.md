---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8d54cd2f31306348b23606a0c7cef175dd307bf6d2ad563e021c12601bef014
title: Disclosure DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-disclosuredmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosuredmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e4e0d14a5f8f6c5ed2f9b3bcad359b885b88c66ec687af16852cca9ab539780e
products:
  - Data 360
---
# Disclosure DMO

## Object Properties

**Object API Name:** `ssot__Disclosure__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AssessmentId** has a FOREIGNKEY relationship with the [Assessment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assessmentdmo-dmo.md) `Id` field.
- **ReplicateResponsesFromId** has a FOREIGNKEY relationship with the [Disclosure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-disclosuredmo-dmo.md) `Id` field.


## Fields

- [AssessmentId](#assessmentid)
- [AuthoringMode](#authoringmode)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DisclosureDefinition](#disclosuredefinition)
- [DisclosureDefinitionVerId](#disclosuredefinitionverid)
- [DisclosureDefVerDesc](#disclosuredefverdesc)
- [DisclosureDefVerNumber](#disclosuredefvernumber)
- [DisclosureDocumentUrl](#disclosuredocumenturl)
- [DisclosureType](#disclosuretype)
- [DisclosureTypeBodyLogoTxt](#disclosuretypebodylogotxt)
- [EndDate](#enddate)
- [ExternalDocumentErrorMessageText](#externaldocumenterrormessagetext)
- [ExternalDocumentLaunchStatus](#externaldocumentlaunchstatus)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsEinsteinGeneratedDraft](#iseinsteingenerateddraft)
- [KQ_AssessmentId](#kq_assessmentid)
- [KQ_Id](#kq_id)
- [KQ_ReplicateResponsesFromId](#kq_replicateresponsesfromid)
- [Name](#name)
- [PredefinedDisclosureDefVersion](#predefineddisclosuredefversion)
- [ReplicateResponsesFromId](#replicateresponsesfromid)
- [ShouldGenDrftRespDocFrEinstein](#shouldgendrftrespdocfreinstein)
- [StartDate](#startdate)
- [Status](#status)
- [Year](#year)

### AssessmentId

- **Field API Name:** `ssot__AssessmentId__c`
- **Data Type:** TEXT
- **Description:** The assesment record that stores the responses submitted for the disclosure.

### AuthoringMode

- **Field API Name:** `ssot__AuthoringMode__c`
- **Data Type:** TEXT
- **Description:** The authoring mode used to launch the disclosure authoring experience.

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

### DisclosureDefinition

- **Field API Name:** `DisclosureDefinition__c`
- **Data Type:** TEXT
- **Description:** The disclosure definition associated with the disclosure.

### DisclosureDefinitionVerId

- **Field API Name:** `DisclosureDefinitionVerId__c`
- **Data Type:** TEXT
- **Description:** The version of the disclosure definition associated with the disclosure.

### DisclosureDefVerDesc

- **Field API Name:** `DisclosureDefVerDesc__c`
- **Data Type:** TEXT
- **Description:** The description of the disclosure definition version associated with the disclosure.

### DisclosureDefVerNumber

- **Field API Name:** `DisclosureDefVerNumber__c`
- **Data Type:** TEXT
- **Description:** The version number of the disclosure definition associated with the disclosure.

### DisclosureDocumentUrl

- **Field API Name:** `ssot__DisclosureDocumentUrl__c`
- **Data Type:** TEXT
- **Description:** The URL of the final disclosure document that's used in the disclosure.

### DisclosureType

- **Field API Name:** `DisclosureType__c`
- **Data Type:** TEXT
- **Description:** The type of disclosure.

### DisclosureTypeBodyLogoTxt

- **Field API Name:** `DisclosureTypeBodyLogoTxt__c`
- **Data Type:** TEXT
- **Description:** The logo of the standard body related to a disclosure type to which an individual or a company is making a disclosure.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the disclosure.

### ExternalDocumentErrorMessageText

- **Field API Name:** `ssot__ExternalDocumentErrorMessageText__c`
- **Data Type:** TEXT
- **Description:** The error associated with the launch of the external document.

### ExternalDocumentLaunchStatus

- **Field API Name:** `ssot__ExternalDocumentLaunchStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the external document launch.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this Disclosure record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsEinsteinGeneratedDraft

- **Field API Name:** `ssot__IsEinsteinGeneratedDraft__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates wether to generate the draft response document using Einstein Search for the disclosure.

### KQ_AssessmentId

- **Field API Name:** `KQ_AssessmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssessmentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReplicateResponsesFromId

- **Field API Name:** `KQ_ReplicateResponsesFromId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReplicateResponsesFromId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the disclosure.

### PredefinedDisclosureDefVersion

- **Field API Name:** `PredefinedDisclosureDefVersion__c`
- **Data Type:** TEXT
- **Description:** Specifies the predefined disclosure definition version associated with the disclosure.

### ReplicateResponsesFromId

- **Field API Name:** `ssot__ReplicateResponsesFromId__c`
- **Data Type:** TEXT
- **Description:** For recurring tasks, the date upon which recurrences end (date only).

### ShouldGenDrftRespDocFrEinstein

- **Field API Name:** `ShouldGenDrftRespDocFrEinstein__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether to generate the draft response document using Einstein Search for the disclosure.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the disclosure.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the disclosure.

### Year

- **Field API Name:** `ssot__Year__c`
- **Data Type:** TEXT
- **Description:** The year for which the disclosure is done.
