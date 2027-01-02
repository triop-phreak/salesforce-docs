---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36e9771a02ad18cf4eaf32cbcc85b448616fe3cb9ae7865fbaf90a63f3b585e6
title: Software License Usage DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-softwarelicenseusagedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-softwarelicenseusagedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97f6cc8536349c6655a73d2a0cbb8f644c27e40d39f3dca93c972652ee50df53
products:
  - Data 360
---
# Software License Usage DMO

stores current state of a license and infor about its allocation to user/device and discovery in cmdb

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `std__SoftwareLicenseUsageDmo__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SoftwareLicenseId** has a FOREIGNKEY relationship with the [Software License DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-softwarelicensedmo-dmo.md) `Id` field.
- **AllocatedToId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **AllocatedToId** has a FOREIGNKEY relationship with the [Employee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-employeedmo-dmo.md) `Id` field.
- **AllocatedToId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **AllocatedToId** has a FOREIGNKEY relationship with the [Configuration Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-configurationitemdmo-dmo.md) `Id` field.
- **AllocatedToUserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **AllocatedToEmployeeId** has a FOREIGNKEY relationship with the [Employee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-employeedmo-dmo.md) `Id` field.
- **AllocatedToAssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **AllocatedToCiId** has a FOREIGNKEY relationship with the [Configuration Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-configurationitemdmo-dmo.md) `Id` field.


## Fields

- [AllocatedDate](#allocateddate)
- [AllocatedToAssetId](#allocatedtoassetid)
- [AllocatedToCiId](#allocatedtociid)
- [AllocatedToEmployeeId](#allocatedtoemployeeid)
- [AllocatedToId](#allocatedtoid)
- [AllocatedToObjectTxt](#allocatedtoobjecttxt)
- [AllocatedToUserId](#allocatedtouserid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DiscoveredCiIdentifier](#discoveredciidentifier)
- [DiscoverySourceType](#discoverysourcetype)
- [ExternalIdentifier](#externalidentifier)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [LastUsedDate](#lastuseddate)
- [LicenseKey](#licensekey)
- [ReclaimDate](#reclaimdate)
- [ReclaimEligibleDate](#reclaimeligibledate)
- [RemovalReasonType](#removalreasontype)
- [SoftwareLicenseId](#softwarelicenseid)
- [Status](#status)
- [SubStatus](#substatus)

### AllocatedDate

- **Field API Name:** `std__AllocatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date when the software license was allocated to the user.

### AllocatedToAssetId

- **Field API Name:** `std__AllocatedToAssetId__c`
- **Data Type:** TEXT
- **Description:** Allocated to Asset Object

### AllocatedToCiId

- **Field API Name:** `std__AllocatedToCiId__c`
- **Data Type:** TEXT
- **Description:** Allocated to Configuration Item Object

### AllocatedToEmployeeId

- **Field API Name:** `std__AllocatedToEmployeeId__c`
- **Data Type:** TEXT
- **Description:** Allocated to Employee Object

### AllocatedToId

- **Field API Name:** `std__AllocatedToId__c`
- **Data Type:** TEXT
- **Description:** Allocated to user or device if available.

### AllocatedToObjectTxt

- **Field API Name:** `std__AllocatedToObjectTxt__c`
- **Data Type:** TEXT
- **Description:** name of the object being referred. Ex - UserDmo, EmployeeDmo, AssetDmo, ConfigurationItemDmo

### AllocatedToUserId

- **Field API Name:** `std__AllocatedToUserId__c`
- **Data Type:** TEXT
- **Description:** Allocated to user Object

### cdp_sys_record_currency

- **Field API Name:** `std__cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `std__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `std__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DiscoveredCiIdentifier

- **Field API Name:** `std__DiscoveredCiIdentifier__c`
- **Data Type:** TEXT
- **Description:** The configuration item associated with the software license.

### DiscoverySourceType

- **Field API Name:** `std__DiscoverySourceType__c`
- **Data Type:** TEXT
- **Description:** Zylo/external system Id for Allocated/Discovered Software in Use

### ExternalIdentifier

- **Field API Name:** `std__ExternalIdentifier__c`
- **Data Type:** TEXT
- **Description:** The external ID from an integrated system, such as a Flexera license or usage ID.

### Id

- **Field API Name:** `std__Id__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the software license usage record.

### InternalOrganizationId

- **Field API Name:** `std__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LastUsedDate

- **Field API Name:** `std__LastUsedDate__c`
- **Data Type:** DATETIME
- **Description:** The date when the software license was most recently used.

### LicenseKey

- **Field API Name:** `std__LicenseKey__c`
- **Data Type:** TEXT
- **Description:** The license key or token associated with the software license.

### ReclaimDate

- **Field API Name:** `std__ReclaimDate__c`
- **Data Type:** DATETIME
- **Description:** The date when the software asset was revoked or deallocated from the user.

### ReclaimEligibleDate

- **Field API Name:** `std__ReclaimEligibleDate__c`
- **Data Type:** DATETIME
- **Description:** Date on which the license becomes eligible for reclaim.

### RemovalReasonType

- **Field API Name:** `std__RemovalReasonType__c`
- **Data Type:** TEXT
- **Description:** Reason the license or subscription was removed.

### SoftwareLicenseId

- **Field API Name:** `std__SoftwareLicenseId__c`
- **Data Type:** TEXT
- **Description:** The software license associated with the usage record.

### Status

- **Field API Name:** `std__Status__c`
- **Data Type:** TEXT
- **Description:** The current status of the software license, such as draft, allocated, or revoked.

### SubStatus

- **Field API Name:** `std__SubStatus__c`
- **Data Type:** TEXT
- **Description:** Current sub status of the subscription.
