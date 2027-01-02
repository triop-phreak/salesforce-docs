---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab7ebe54834da1decda2e7066b0187ce0cb1e687d03e95fa54a14b8326f169ad
title: Business Profile DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-businessprofiledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businessprofiledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2243ffe82b51f269dfe7c4fc281b610cafde0c3ba9b76e1215ef92c4c17d5a45
products:
  - Data 360
---
# Business Profile DMO

Details about a business for which the business owner is submitting on license or permit applications. This entity provides additional context about a business with details include Employer Identification Number, Business Structure etc.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `BusinessProfile_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [BusinessOperatingName](#businessoperatingname)
- [BusinessPartnerCode](#businesspartnercode)
- [BusinessPartnerRgstrName](#businesspartnerrgstrname)
- [BusinessPartnerType](#businesspartnertype)
- [BusinessProfileName](#businessprofilename)
- [BusinessStructure](#businessstructure)
- [BusinessTaxIdentifier](#businesstaxidentifier)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExternalReferenceNumber](#externalreferencenumber)
- [GeographicRegion](#geographicregion)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountId](#kq_accountid)
- [KQ_Id](#kq_id)
- [ServiceType](#servicetype)

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Account record.

### BusinessOperatingName

- **Field API Name:** `BusinessOperatingName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the business operating name.

### BusinessPartnerCode

- **Field API Name:** `BusinessPartnerCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the business partner code.

### BusinessPartnerRgstrName

- **Field API Name:** `BusinessPartnerRgstrName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the business partner rgstr name.

### BusinessPartnerType

- **Field API Name:** `BusinessPartnerType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the business partner type.

### BusinessProfileName

- **Field API Name:** `BusinessProfileName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the business profile name.

### BusinessStructure

- **Field API Name:** `BusinessStructure__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the business structure.

### BusinessTaxIdentifier

- **Field API Name:** `BusinessTaxIdentifier__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the business tax identifier.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalReferenceNumber

- **Field API Name:** `ExternalReferenceNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the external reference number.

### GeographicRegion

- **Field API Name:** `GeographicRegion__c`
- **Data Type:** TEXT
- **Description:** Geographic region associated with the record or engagement.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### ServiceType

- **Field API Name:** `ServiceType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the service type.
