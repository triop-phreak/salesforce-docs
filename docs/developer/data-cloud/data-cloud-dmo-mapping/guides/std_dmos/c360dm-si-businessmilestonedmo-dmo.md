---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56f96454cc73fdb48c1663b4dda2145cadc64907cce9ba9f2bcbdaee9a7c3b78
title: Business Milestone DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-businessmilestonedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businessmilestonedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7022fec43683f97e2dd7e2236e9fc174b51c4b63d9c1b7a73ad24efd6261242c
products:
  - Data 360
---
# Business Milestone DMO

## Object Properties

**Object API Name:** `ssot__BusinessMilestone__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PrimaryAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **MilestoneSiteId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [ExpirationDate](#expirationdate)
- [ExpirationDescription](#expirationdescription)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsExpired](#isexpired)
- [IsTentative](#istentative)
- [KQ_Id](#kq_id)
- [KQ_MilestoneSiteId](#kq_milestonesiteid)
- [KQ_PrimaryAccountId](#kq_primaryaccountid)
- [MilestoneDate](#milestonedate)
- [MilestoneDescription](#milestonedescription)
- [MilestoneSiteId](#milestonesiteid)
- [MilestoneType](#milestonetype)
- [Name](#name)
- [PrimaryAccountId](#primaryaccountid)
- [SourceSystem](#sourcesystem)
- [SourceSystemIdentifier](#sourcesystemidentifier)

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

### ExpirationDate

- **Field API Name:** `ssot__ExpirationDate__c`
- **Data Type:** DATETIME
- **Description:** The date when the business milestone expired.

### ExpirationDescription

- **Field API Name:** `ssot__ExpirationDescription__c`
- **Data Type:** TEXT
- **Description:** The reason why the business milestone expired.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this BusinessMilestone record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsExpired

- **Field API Name:** `ssot__IsExpired__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the business milestone has expired.

### IsTentative

- **Field API Name:** `ssot__IsTentative__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates that the exact date of the business milestone is not known.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_MilestoneSiteId

- **Field API Name:** `KQ_MilestoneSiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MilestoneSiteId

### KQ_PrimaryAccountId

- **Field API Name:** `KQ_PrimaryAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrimaryAccountId

### MilestoneDate

- **Field API Name:** `ssot__MilestoneDate__c`
- **Data Type:** DATETIME
- **Description:** The date on which the business milestone occurred.

### MilestoneDescription

- **Field API Name:** `ssot__MilestoneDescription__c`
- **Data Type:** TEXT
- **Description:** The description of the business milestone.

### MilestoneSiteId

- **Field API Name:** `ssot__MilestoneSiteId__c`
- **Data Type:** TEXT
- **Description:** The location where the business milestone occurred.

### MilestoneType

- **Field API Name:** `ssot__MilestoneType__c`
- **Data Type:** TEXT
- **Description:** The type of the business milestone. Example values include Award, Bankruptcy, and Executive Change.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** An auto-generated number assigned to this record.

### PrimaryAccountId

- **Field API Name:** `ssot__PrimaryAccountId__c`
- **Data Type:** TEXT
- **Description:** The primary business account this business milestone is related to.

### SourceSystem

- **Field API Name:** `ssot__SourceSystem__c`
- **Data Type:** TEXT
- **Description:** The name of the source system this record was obtained from.

### SourceSystemIdentifier

- **Field API Name:** `ssot__SourceSystemIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of this record in the source system. This field is unique within your organization.
