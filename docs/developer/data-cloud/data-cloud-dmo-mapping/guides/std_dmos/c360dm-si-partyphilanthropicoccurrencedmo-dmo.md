---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74518abbf597b47ca329bdb1da61b92978e0c4b7dca3f8ba7a1c69d7b67c1813
title: Party Philanthropic Occurrence DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-partyphilanthropicoccurrencedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyphilanthropicoccurrencedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80b106fd0b1c2c9d6c8a0ee3c13c231db11cced136614e2bf261affd1c06a286
products:
  - Data 360
---
# Party Philanthropic Occurrence DMO

## Object Properties

**Object API Name:** `ssot__PartyPhilanthropicOccurrence__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **AttributedUserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **PartyPhilanthropicAssessmentId** has a FOREIGNKEY relationship with the [Party Philanthropic Assessment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyphilanthropicassessmentdmo-dmo.md) `Id` field.
- **ParticipantId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **SourceId** has a FOREIGNKEY relationship with the [Business Milestone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businessmilestonedmo-dmo.md) `Id` field.
- **RelatedOrganizationId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **SourceId** has a FOREIGNKEY relationship with the [Person Life Event DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personlifeeventdmo-dmo.md) `Id` field.
- **SourceId** has a FOREIGNKEY relationship with the [Conv Channel Engagement Summary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-convchannelengagementsummarydmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [AttributedUserId](#attributeduserid)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CollectedDate](#collecteddate)
- [ContactId](#contactid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EstimatedValueAmount](#estimatedvalueamount)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_AttributedUserId](#kq_attributeduserid)
- [KQ_CaseId](#kq_caseid)
- [KQ_ContactId](#kq_contactid)
- [KQ_Id](#kq_id)
- [KQ_ParticipantId](#kq_participantid)
- [KQ_PartyPhilanthropicAssessmentId](#kq_partyphilanthropicassessmentid)
- [KQ_RelatedOrganizationId](#kq_relatedorganizationid)
- [KQ_SourceId](#kq_sourceid)
- [Name](#name)
- [OccurrenceType](#occurrencetype)
- [OtherSourceName](#othersourcename)
- [ParticipantId](#participantid)
- [PartyPhilanthropicAssessmentId](#partyphilanthropicassessmentid)
- [PartyPhilanthropicRsrchPrflId](#partyphilanthropicrsrchprflid)
- [RelatedOrganizationId](#relatedorganizationid)
- [ResearchEndDate](#researchenddate)
- [ResearchHours](#researchhours)
- [ResearchSharedDate](#researchshareddate)
- [ResearchStartDate](#researchstartdate)
- [ResearchType](#researchtype)
- [SourceId](#sourceid)
- [SourceObject](#sourceobject)
- [SourceType](#sourcetype)
- [SummaryText](#summarytext)
- [VerificationType](#verificationtype)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The account associated with the occurence.

### AttributedUserId

- **Field API Name:** `ssot__AttributedUserId__c`
- **Data Type:** TEXT
- **Description:** The user the research is attributed to.

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The case that delivers the research.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CollectedDate

- **Field API Name:** `ssot__CollectedDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the information about the occurrence was collected.

### ContactId

- **Field API Name:** `ssot__ContactId__c`
- **Data Type:** TEXT
- **Description:** The contact associated with the occurence.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EstimatedValueAmount

- **Field API Name:** `ssot__EstimatedValueAmount__c`
- **Data Type:** DOUBLE
- **Description:** The estimated monetary value of the occurence.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PartyPhilanthropicOccurrence record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_AttributedUserId

- **Field API Name:** `KQ_AttributedUserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AttributedUserId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParticipantId

- **Field API Name:** `KQ_ParticipantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParticipantId

### KQ_PartyPhilanthropicAssessmentId

- **Field API Name:** `KQ_PartyPhilanthropicAssessmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PartyPhilanthropicAssessmentId

### KQ_RelatedOrganizationId

- **Field API Name:** `KQ_RelatedOrganizationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedOrganizationId

### KQ_SourceId

- **Field API Name:** `KQ_SourceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** An auto-generated string or number assigned to the party philanthropic occurrence.

### OccurrenceType

- **Field API Name:** `ssot__OccurrenceType__c`
- **Data Type:** TEXT
- **Description:** The type of occurence, such as donation history, net worth, volunteer hours, and inheritance.

### OtherSourceName

- **Field API Name:** `ssot__OtherSourceName__c`
- **Data Type:** TEXT
- **Description:** The description of an occurence source that's n't an object.

### ParticipantId

- **Field API Name:** `ssot__ParticipantId__c`
- **Data Type:** TEXT
- **Description:** The participant contact involved in collecting the research.

### PartyPhilanthropicAssessmentId

- **Field API Name:** `ssot__PartyPhilanthropicAssessmentId__c`
- **Data Type:** TEXT
- **Description:** The party philanthropic assessment associated with the occurence.

### PartyPhilanthropicRsrchPrflId

- **Field API Name:** `ssot__PartyPhilanthropicRsrchPrflId__c`
- **Data Type:** TEXT
- **Description:** The research profile associated with the occurrence.

### RelatedOrganizationId

- **Field API Name:** `ssot__RelatedOrganizationId__c`
- **Data Type:** TEXT
- **Description:** The account of the organization that provided the occurence.

### ResearchEndDate

- **Field API Name:** `ssot__ResearchEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The end date of the research, used to measure the duration of the research period and assess the efficiency of the research.

### ResearchHours

- **Field API Name:** `ssot__ResearchHours__c`
- **Data Type:** DOUBLE
- **Description:** The total hours spent researching the occurrence, used to track resource allocation and time spent on researching each prospect.

### ResearchSharedDate

- **Field API Name:** `ssot__ResearchSharedDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the completed research is shared with the relationship officer, used to ensure transparency and track the flow of information in prospect engagement.

### ResearchStartDate

- **Field API Name:** `ssot__ResearchStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the research, used to create a timeline for the research process and track the duration of the research phase.

### ResearchType

- **Field API Name:** `ssot__ResearchType__c`
- **Data Type:** TEXT
- **Description:** The classification of research for the occurence.

### SourceId

- **Field API Name:** `ssot__SourceId__c`
- **Data Type:** TEXT
- **Description:** The source business milestone, life event, or interaction summary associated wiith the occurence.

### SourceObject

- **Field API Name:** `ssot__SourceObject__c`
- **Data Type:** TEXT
- **Description:** The source record's object associated wiith the occurence.

### SourceType

- **Field API Name:** `ssot__SourceType__c`
- **Data Type:** TEXT
- **Description:** The type of source, such as external interaction, internal data, third-party data, and public records.

### SummaryText

- **Field API Name:** `ssot__SummaryText__c`
- **Data Type:** TEXT
- **Description:** A descriptive summary of the occurence.

### VerificationType

- **Field API Name:** `ssot__VerificationType__c`
- **Data Type:** TEXT
- **Description:** The verification type of known or inferred.
