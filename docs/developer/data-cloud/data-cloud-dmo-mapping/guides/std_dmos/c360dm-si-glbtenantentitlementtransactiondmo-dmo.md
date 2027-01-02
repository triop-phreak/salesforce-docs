---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1798f0a6bb6b14f6bef9562ac91fa2f4cbfb8c832735048594a2318cfe3d8f74
title: Glb Tenant Entitlement Transaction DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-glbtenantentitlementtransactiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-glbtenantentitlementtransactiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 660ca03ec0c9dc3e7765c3520e36b710fdbbbe7a549ea2f16c53bc8208f777d9
products:
  - Data 360
---
# Glb Tenant Entitlement Transaction DMO

Global representation of tenant entitlement transaction records across many tenants.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `GlbTenantEntitlementTransaction_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 264 and later versions  
**Primary Key Field:** Id  

## Fields

- [BusinessEnvType](#businessenvtype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedByIdentifier](#createdbyidentifier)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EndDate](#enddate)
- [EntitlementCardDefDevlName](#entitlementcarddefdevlname)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsDeleted](#isdeleted)
- [KQ_Id](#kq_id)
- [LastModifiedDate](#lastmodifieddate)
- [MgmtOrgContract](#mgmtorgcontract)
- [MgmtOrgEntitlementSchedule](#mgmtorgentitlementschedule)
- [Multiplier](#multiplier)
- [OrgIdentifier](#orgidentifier)
- [Quantity](#quantity)
- [RawQuantity](#rawquantity)
- [RelatedEntitlementTransaction](#relatedentitlementtransaction)
- [StartDate](#startdate)
- [SystemModstamp](#systemmodstamp)
- [TransactionSubtype](#transactionsubtype)
- [TransactionType](#transactiontype)
- [Unit](#unit)
- [UsageModel](#usagemodel)
- [UsageSubtype0](#usagesubtype0)
- [UsageSubtype1](#usagesubtype1)
- [UsageSubtype2](#usagesubtype2)
- [UsageTypeDef](#usagetypedef)

### BusinessEnvType

- **Field API Name:** `BusinessEnvType__c`
- **Data Type:** TEXT
- **Description:** The environment type of customer org that triggered the usage, for example, sandbox or production.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** The Data Cloud system-assigned record currency code.

### CreatedByIdentifier

- **Field API Name:** `CreatedByIdentifier__c`
- **Data Type:** TEXT
- **Description:** User Id of who created the entitlement.

### CreatedDate

- **Field API Name:** `CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** When the entitlement was created.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** The Data Cloud data source that produced this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** The Data Cloud data source object that produced this record.

### EndDate

- **Field API Name:** `EndDate__c`
- **Data Type:** DATETIME
- **Description:** The end date of the entitlement.

### EntitlementCardDefDevlName

- **Field API Name:** `EntitlementCardDefDevlName__c`
- **Data Type:** TEXT
- **Description:** A globally unique name identifying an entitlement card definition.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for a record (primary key).

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** The Data Cloud internal organization identifier this record belongs to.

### IsDeleted

- **Field API Name:** `IsDeleted__c`
- **Data Type:** TEXT
- **Description:** Indicates whether the entitlement transaction has been deleted.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### LastModifiedDate

- **Field API Name:** `LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date on which this was last modified.

### MgmtOrgContract

- **Field API Name:** `MgmtOrgContract__c`
- **Data Type:** TEXT
- **Description:** Id of the contract for this entitlement in management org.

### MgmtOrgEntitlementSchedule

- **Field API Name:** `MgmtOrgEntitlementSchedule__c`
- **Data Type:** TEXT
- **Description:** EntitlementSchedule__c custom object's id field in org62 so that sequoia can lookup the contract information for this entitlement.

### Multiplier

- **Field API Name:** `Multiplier__c`
- **Data Type:** DOUBLE
- **Description:** Multiplier for this combination of usageType+usageSubType(s). Entitlement consumed = (reported raw usage x multiplier) / unit.

### OrgIdentifier

- **Field API Name:** `OrgIdentifier__c`
- **Data Type:** TEXT
- **Description:** OrgId for this entitlement.

### Quantity

- **Field API Name:** `Quantity__c`
- **Data Type:** DOUBLE
- **Description:** Quantity allowed in this entitlement.

### RawQuantity

- **Field API Name:** `RawQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Raw usage quantity.

### RelatedEntitlementTransaction

- **Field API Name:** `RelatedEntitlementTransaction__c`
- **Data Type:** TEXT
- **Description:** This is a self referencing foreign key. Related to Reduction orders, this field contains the original entitlement (ID) against which the reduction order was placed.

### StartDate

- **Field API Name:** `StartDate__c`
- **Data Type:** DATETIME
- **Description:** The start date of the entitlement.

### SystemModstamp

- **Field API Name:** `SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** System stamp.

### TransactionSubtype

- **Field API Name:** `TransactionSubtype__c`
- **Data Type:** TEXT
- **Description:** Enum representing additional details about the type of entitlement. For instance, for "addition" entitlements this would contain whether it was part of purchasing the base SKU or if it was an add-on.

### TransactionType

- **Field API Name:** `TransactionType__c`
- **Data Type:** TEXT
- **Description:** Enum representing the type of entitlement.

### Unit

- **Field API Name:** `Unit__c`
- **Data Type:** DOUBLE
- **Description:** Raw units matches the usage type UnitOfMeasure. e.g if you consume 4 card credits per 1000 rows then multiplier = 4 and unit = 1000.

### UsageModel

- **Field API Name:** `UsageModel__c`
- **Data Type:** TEXT
- **Description:** Enum representing the GTM usage tracking model for an entitlement.

### UsageSubtype0

- **Field API Name:** `UsageSubtype0__c`
- **Data Type:** TEXT
- **Description:** Usage sub type0 definition.

### UsageSubtype1

- **Field API Name:** `UsageSubtype1__c`
- **Data Type:** TEXT
- **Description:** Usage sub type1 definition.

### UsageSubtype2

- **Field API Name:** `UsageSubtype2__c`
- **Data Type:** TEXT
- **Description:** Usage sub type2 definition.

### UsageTypeDef

- **Field API Name:** `UsageTypeDef__c`
- **Data Type:** TEXT
- **Description:** Usage type definition.
