---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70f272b3c32bda06a637e34149e39d3ce185225601ed118b347db3b1b3b25078
title: Donor Gift Concept Opportunity DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-donorgiftconceptopportunitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-donorgiftconceptopportunitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fb1bb283a76f03c37e842c8572e58248f7c7f28c9d8e6abf4ac188a6f106e71
products:
  - Data 360
---
# Donor Gift Concept Opportunity DMO

Junction object linking Donor Gift Concepts to Opportunities for tracking progression from concept to commitment.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `DonorGiftConceptOpportunity_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DonorGiftConceptId** has a FOREIGNKEY relationship with the [Donor Gift Concept DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-donorgiftconceptdmo-dmo.md) `Id` field.
- **OpportunityId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DonorGiftConceptId](#donorgiftconceptid)
- [DonorGiftConceptOpportunityName](#donorgiftconceptopportunityname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DonorGiftConceptId](#kq_donorgiftconceptid)
- [KQ_Id](#kq_id)
- [KQ_OpportunityId](#kq_opportunityid)
- [OpportunityAmt](#opportunityamt)
- [OpportunityCloseDate](#opportunityclosedate)
- [OpportunityId](#opportunityid)
- [OpportunityStageName](#opportunitystagename)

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

### DonorGiftConceptId

- **Field API Name:** `DonorGiftConceptId__c`
- **Data Type:** TEXT
- **Description:** The donor gift concept associated with this donor gift concept opportunity.

### DonorGiftConceptOpportunityName

- **Field API Name:** `DonorGiftConceptOpportunityName__c`
- **Data Type:** TEXT
- **Description:** The name of the Donor Gift Concept Opportunity

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_DonorGiftConceptId

- **Field API Name:** `KQ_DonorGiftConceptId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DonorGiftConceptId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OpportunityId

- **Field API Name:** `KQ_OpportunityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OpportunityId

### OpportunityAmt

- **Field API Name:** `OpportunityAmt__c`
- **Data Type:** CURRENCY
- **Description:** The estimated total gift amount of the associated opportunity.

### OpportunityCloseDate

- **Field API Name:** `OpportunityCloseDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the associated opportunity is expected to close.

### OpportunityId

- **Field API Name:** `OpportunityId__c`
- **Data Type:** TEXT
- **Description:** The opportunity associated with the donor gift concept.

### OpportunityStageName

- **Field API Name:** `OpportunityStageName__c`
- **Data Type:** TEXT
- **Description:** The stage of the associated opportunity.
