---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a921848a94b1fc76a173b807a4a9366289786080081d28c614e81236a46daa7c
title: Care Gap Campaign DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-caregapcampaigndmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caregapcampaigndmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9e569ade6605d00d1daf42e5d54b021c30592ca57ae5bcf9c60cd473a4c6db4
products:
  - Data 360
---
# Care Gap Campaign DMO

Represents a targeted outreach campaign created to address a specific care gap.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CareGapCampaign_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CareGapId** has a FOREIGNKEY relationship with the [Care Gap DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-caregapdmo-dmo.md) `Id` field.
- **CampaignId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **FlowId** has a FOREIGNKEY relationship with the [Flow DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-flowdmo-dmo.md) `Id` field.


## Fields

- [CampaignId](#campaignid)
- [CareGapId](#caregapid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FlowId](#flowid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [SourceSystemIdentifier](#sourcesystemidentifier)
- [SourceSystemModifiedDateTime](#sourcesystemmodifieddatetime)
- [SourceSystemName](#sourcesystemname)

### CampaignId

- **Field API Name:** `CampaignId__c`
- **Data Type:** TEXT
- **Description:** The campaign associated with the flow record or the campaign record in which the care gap associated was targeted

### CareGapId

- **Field API Name:** `CareGapId__c`
- **Data Type:** TEXT
- **Description:** The care gap which is associated with the flow record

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

### FlowId

- **Field API Name:** `FlowId__c`
- **Data Type:** TEXT
- **Description:** The flow record associated with the campaign

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Primary Key

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SourceSystemIdentifier

- **Field API Name:** `SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the record in the external source system.

### SourceSystemModifiedDateTime

- **Field API Name:** `SourceSystemModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date that the record was last modified in the external source system.

### SourceSystemName

- **Field API Name:** `SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** The name of external source system from which the record was imported.
