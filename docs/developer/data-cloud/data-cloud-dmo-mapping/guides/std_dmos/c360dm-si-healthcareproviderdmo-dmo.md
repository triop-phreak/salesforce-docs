---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbab5045a64ca06329174bbc23fb840771528ff220a1c72ec8c2cd50044b0e62
title: Healthcare Provider DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-healthcareproviderdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41340e0c8531ee0060569b90b2941758df86becddf78fd9a2291ef888552491c
products:
  - Data 360
---
# Healthcare Provider DMO

## Object Properties

**Object API Name:** `ssot__HealthcareProvider__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **RelatedUserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ProviderServiceOrgAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [CanDispenseMedication](#candispensemedication)
- [CAQHIdentifierText](#caqhidentifiertext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataChangeCommentText](#datachangecommenttext)
- [DataSourceId](#datasourceid)
- [DataSourceName](#datasourcename)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DoesParticipateInResearchStudy](#doesparticipateinresearchstudy)
- [DoesUseElecDataCapture](#doesuseelecdatacapture)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [EHRSystemName](#ehrsystemname)
- [FullName](#fullname)
- [HasCarrierContract](#hascarriercontract)
- [HealthcareProviderClassification](#healthcareproviderclassification)
- [HealthcareProviderDesignation](#healthcareproviderdesignation)
- [HealthcareProviderStatus](#healthcareproviderstatus)
- [HealthcareProviderType](#healthcareprovidertype)
- [Id](#id)
- [InitialStartDate](#initialstartdate)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ProviderServiceOrgAccountId](#kq_providerserviceorgaccountid)
- [KQ_RelatedUserId](#kq_relateduserid)
- [Name](#name)
- [OperatingCountry](#operatingcountry)
- [PractitionerId](#practitionerid)
- [PractitionerTitleName](#practitionertitlename)
- [ProviderClass](#providerclass)
- [ProviderServiceOrgAccountId](#providerserviceorgaccountid)
- [ReferredByContactId](#referredbycontactid)
- [RelatedUserId](#relateduserid)
- [ShouldExcludeFromSearch](#shouldexcludefromsearch)
- [SourceSystemModifiedDateTime](#sourcesystemmodifieddatetime)
- [TerminationDate](#terminationdate)
- [TerminationReasonText](#terminationreasontext)
- [TotalLicensedBedsCount](#totallicensedbedscount)

### CanDispenseMedication

- **Field API Name:** `ssot__CanDispenseMedication__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the provider dispenses medication.

### CAQHIdentifierText

- **Field API Name:** `ssot__CAQHIdentifierText__c`
- **Data Type:** TEXT
- **Description:** Unique identifier issued by The Council for Affordable Quality Healthcare (“CAQH”) non-profit organization to providers.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataChangeCommentText

- **Field API Name:** `ssot__DataChangeCommentText__c`
- **Data Type:** TEXT
- **Description:** The comments for the data change.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceName

- **Field API Name:** `ssot__DataSourceName__c`
- **Data Type:** TEXT
- **Description:** The external data source name.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the healthcare provider.

### DoesParticipateInResearchStudy

- **Field API Name:** `ssot__DoesParticipateInResearchStudy__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the healthcare provider participates in research studies (true) or not (false).

### DoesUseElecDataCapture

- **Field API Name:** `ssot__DoesUseElecDataCapture__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the healthcare provider uses Electronic Data Capture (EDC) system (true) or not (false).

### EffectiveFromDate

- **Field API Name:** `ssot__EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** The date from which this provider is effective.

### EffectiveToDate

- **Field API Name:** `ssot__EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** The date on which this provider is no longer effective.

### EHRSystemName

- **Field API Name:** `ssot__EHRSystemName__c`
- **Data Type:** TEXT
- **Description:** Name of the primary EHR system used at the healthcare location.

### FullName

- **Field API Name:** `ssot__FullName__c`
- **Data Type:** TEXT
- **Description:** The full name of the healthcare provider.

### HasCarrierContract

- **Field API Name:** `ssot__HasCarrierContract__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the healthcare provider has carrier contract (true) or not (false).

### HealthcareProviderClassification

- **Field API Name:** `ssot__HealthcareProviderClassification__c`
- **Data Type:** TEXT
- **Description:** The classification of the healthcare provider, such as Previous Partner, Key Opinion Leader, Novice Member, Speaker.

### HealthcareProviderDesignation

- **Field API Name:** `ssot__HealthcareProviderDesignation__c`
- **Data Type:** TEXT
- **Description:** The professional designation of the doctor.

### HealthcareProviderStatus

- **Field API Name:** `ssot__HealthcareProviderStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the healthcare provider. Maximum size is 15 characters.

### HealthcareProviderType

- **Field API Name:** `ssot__HealthcareProviderType__c`
- **Data Type:** TEXT
- **Description:** Type of Healthcare Provider such as Pharmacy, Clinic.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this HealthcareProvider record. Maximum size is 36 characters.

### InitialStartDate

- **Field API Name:** `ssot__InitialStartDate__c`
- **Data Type:** DATEONLY
- **Description:** Date that the facility first became operational or the practitioner first started practicing.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ProviderServiceOrgAccountId

- **Field API Name:** `KQ_ProviderServiceOrgAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProviderServiceOrgAccountId

### KQ_RelatedUserId

- **Field API Name:** `KQ_RelatedUserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RelatedUserId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** What type of id the provider have. For example, NPI, Medicare  if in USA.

### OperatingCountry

- **Field API Name:** `ssot__OperatingCountry__c`
- **Data Type:** TEXT
- **Description:** The county to which healthcare provider belong to.

### PractitionerId

- **Field API Name:** `ssot__PractitionerId__c`
- **Data Type:** TEXT
- **Description:** Practitioner that this healthcare provider record is associated with.

### PractitionerTitleName

- **Field API Name:** `ssot__PractitionerTitleName__c`
- **Data Type:** TEXT
- **Description:** Title of a Healthcare Practitioner like MD, NP.

### ProviderClass

- **Field API Name:** `ssot__ProviderClass__c`
- **Data Type:** TEXT
- **Description:** Class of facility, such as an IPA, medical group, or solo practitioner.

### ProviderServiceOrgAccountId

- **Field API Name:** `ssot__ProviderServiceOrgAccountId__c`
- **Data Type:** TEXT
- **Description:** Account of the healthcare provider.

### ReferredByContactId

- **Field API Name:** `ssot__ReferredByContactId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. HealthcareProviders is the relationship name and Contact is the referenced object. Maximum size is 15 characters.

### RelatedUserId

- **Field API Name:** `ssot__RelatedUserId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. HealthcareProviders is the relationship name and User is the referenced object. Maximum size is 15 characters.

### ShouldExcludeFromSearch

- **Field API Name:** `ssot__ShouldExcludeFromSearch__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the healthcare provider should exclude from search (true) or not (false).

### SourceSystemModifiedDateTime

- **Field API Name:** `ssot__SourceSystemModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The last updated timestamp on when record was updated in the source system.

### TerminationDate

- **Field API Name:** `ssot__TerminationDate__c`
- **Data Type:** DATEONLY
- **Description:** Termination date for this provider.

### TerminationReasonText

- **Field API Name:** `ssot__TerminationReasonText__c`
- **Data Type:** TEXT
- **Description:** The text content for the termination reason of the healthcare provider. Maximum size is 255 characters.

### TotalLicensedBedsCount

- **Field API Name:** `ssot__TotalLicensedBedsCount__c`
- **Data Type:** DOUBLE
- **Description:** Total number of licensed beds at this facility, if applicable.
