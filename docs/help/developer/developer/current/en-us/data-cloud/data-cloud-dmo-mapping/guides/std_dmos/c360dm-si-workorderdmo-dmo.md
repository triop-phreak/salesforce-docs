---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 809614b11091c0fc31e5c2455e7a384e42b292812d4f5904f69ac27f686bbebe
title: Work Order DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-workorderdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workorderdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8130930eb1c16701a3a89895775b7388ba3fc8b4874773b50840906596951643
products:
  - Data 360
---
# Work Order DMO

## Object Properties

**Object API Name:** `ssot__WorkOrder__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProductServiceCampaignId** has a FOREIGNKEY relationship with the [Product Service Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productservicecampaigndmo-dmo.md) `Id` field.
- **ProductServiceCampaignItemId** has a FOREIGNKEY relationship with the [Product Service Campaign Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productservicecampaignitemdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **LastModifiedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **DurationUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **CreatedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **OperatingHoursId** has a FOREIGNKEY relationship with the [Operating Hours DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-operatinghoursdmo-dmo.md) `Id` field.
- **ReturnOrderProductId** has a FOREIGNKEY relationship with the [Return Order Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-returnorderproductdmo-dmo.md) `Id` field.
- **ReturnOrderId** has a FOREIGNKEY relationship with the [Return Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-returnorderdmo-dmo.md) `Id` field.
- **PriceBookId** has a FOREIGNKEY relationship with the [Price Book DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-pricebookdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **AssetWarrantyTermId** has a FOREIGNKEY relationship with the [Asset Warranty Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetwarrantytermdmo-dmo.md) `Id` field.
- **AssetId** has a FOREIGNKEY relationship with the [Asset DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-assetdmo-dmo.md) `Id` field.
- **AddressId** has a FOREIGNKEY relationship with the [Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-addressdmo-dmo.md) `Id` field.
- **ContractId** has a FOREIGNKEY relationship with the [Contract DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contractdmo-dmo.md) `Id` field.
- **WorkTypeId** has a FOREIGNKEY relationship with the [Work Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-worktypedmo-dmo.md) `Id` field.
- **ParentWorkOrderId** has a FOREIGNKEY relationship with the [Work Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workorderdmo-dmo.md) `Id` field.
- **RootWorkOrderId** has a FOREIGNKEY relationship with the [Work Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-workorderdmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [AccountId](#accountid)
- [AddressId](#addressid)
- [AssetId](#assetid)
- [AssetWarrantyTermId](#assetwarrantytermid)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContractId](#contractid)
- [CreatedById](#createdbyid)
- [CreatedDate](#createddate)
- [Currency](#currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DiscountPercent](#discountpercent)
- [DurationInMinutes](#durationinminutes)
- [DurationQuantity](#durationquantity)
- [DurationUOMId](#durationuomid)
- [EndDateTime](#enddatetime)
- [EntitlementProcessEndDateTime](#entitlementprocessenddatetime)
- [EntitlementProcessStartDateTime](#entitlementprocessstartdatetime)
- [GenerationMethodCode](#generationmethodcode)
- [GeocodeAccuracy](#geocodeaccuracy)
- [GrandTotalAmount](#grandtotalamount)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [IsClosed](#isclosed)
- [IsGeneratedFromMaintenancePlan](#isgeneratedfrommaintenanceplan)
- [IsMilestoneCountdownStopped](#ismilestonecountdownstopped)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_AccountId](#kq_accountid)
- [KQ_AddressId](#kq_addressid)
- [KQ_AssetId](#kq_assetid)
- [KQ_AssetWarrantyTermId](#kq_assetwarrantytermid)
- [KQ_CaseId](#kq_caseid)
- [KQ_ContractId](#kq_contractid)
- [KQ_CreatedById](#kq_createdbyid)
- [KQ_DurationUOMId](#kq_durationuomid)
- [KQ_Id](#kq_id)
- [KQ_LastModifiedById](#kq_lastmodifiedbyid)
- [KQ_LocationId](#kq_locationid)
- [KQ_OperatingHoursId](#kq_operatinghoursid)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ParentWorkOrderId](#kq_parentworkorderid)
- [KQ_PriceBookId](#kq_pricebookid)
- [KQ_ProductServiceCampaignId](#kq_productservicecampaignid)
- [KQ_ProductServiceCampaignItemId](#kq_productservicecampaignitemid)
- [KQ_ReturnOrderId](#kq_returnorderid)
- [KQ_ReturnOrderProductId](#kq_returnorderproductid)
- [KQ_RootWorkOrderId](#kq_rootworkorderid)
- [KQ_WorkTypeId](#kq_worktypeid)
- [LastModifiedById](#lastmodifiedbyid)
- [LastModifiedDate](#lastmodifieddate)
- [LineItemCount](#lineitemcount)
- [LocationId](#locationid)
- [MilestoneCountdownStopDateTime](#milestonecountdownstopdatetime)
- [MilestoneStatusCode](#milestonestatuscode)
- [MinimumCrewSizeNumber](#minimumcrewsizenumber)
- [OperatingHoursId](#operatinghoursid)
- [OwnerId](#ownerid)
- [ParentWorkOrderId](#parentworkorderid)
- [PriceBookId](#pricebookid)
- [ProcessType](#processtype)
- [ProductServiceCampaignId](#productservicecampaignid)
- [ProductServiceCampaignItemId](#productservicecampaignitemid)
- [RecommendedCrewSizeNumber](#recommendedcrewsizenumber)
- [RecordTypeName](#recordtypename)
- [ReturnOrderId](#returnorderid)
- [ReturnOrderProductId](#returnorderproductid)
- [RootWorkOrderId](#rootworkorderid)
- [ServiceAppointmentCount](#serviceappointmentcount)
- [ServiceReportLanguage](#servicereportlanguage)
- [ServiceTerritoryId](#serviceterritoryid)
- [StartDateTime](#startdatetime)
- [SubjectText](#subjecttext)
- [SubTotalAmount](#subtotalamount)
- [SuggestedMaintenanceDateTime](#suggestedmaintenancedatetime)
- [SystemModstamp](#systemmodstamp)
- [TaxAmount](#taxamount)
- [TotalPriceAmount](#totalpriceamount)
- [WorkOrderDate](#workorderdate)
- [WorkOrderDurationSource](#workorderdurationsource)
- [WorkOrderNumber](#workordernumber)
- [WorkOrderPriority](#workorderpriority)
- [WorkOrderStatus](#workorderstatus)
- [WorkOrderStatusCategory](#workorderstatuscategory)
- [WorkTypeId](#worktypeid)

### AccountContactId

- **Field API Name:** `ssot__AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Reference to the contact related to the Account.

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The account associated with the work order.

### AddressId

- **Field API Name:** `ssot__AddressId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AssetId

- **Field API Name:** `ssot__AssetId__c`
- **Data Type:** TEXT
- **Description:** The asset associated with the work order.

### AssetWarrantyTermId

- **Field API Name:** `ssot__AssetWarrantyTermId__c`
- **Data Type:** TEXT
- **Description:** Reference to the related Asset Warranty Term.

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The case associated with the work order.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContractId

- **Field API Name:** `ssot__ContractId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Contract.

### CreatedById

- **Field API Name:** `ssot__CreatedById__c`
- **Data Type:** TEXT
- **Description:** User who created the record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

### Currency

- **Field API Name:** `ssot__Currency__c`
- **Data Type:** TEXT
- **Description:** ISO 4217 currency code associated with the record.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** The description of the work order. Try to include the steps needed to change the work order’s status to Completed.

### DiscountPercent

- **Field API Name:** `ssot__DiscountPercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage value for discount percent of the work order.

### DurationInMinutes

- **Field API Name:** `ssot__DurationInMinutes__c`
- **Data Type:** DOUBLE
- **Description:** The estimated duration in minutes. For internal use only.

### DurationQuantity

- **Field API Name:** `ssot__DurationQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The estimated time required to complete the work order.

### DurationUOMId

- **Field API Name:** `ssot__DurationUOMId__c`
- **Data Type:** TEXT
- **Description:** Unit of Measurement of the Duration. For example, Hours, Minutes.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the work order is completed.

### EntitlementProcessEndDateTime

- **Field API Name:** `ssot__EntitlementProcessEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date work order exits an entitlement process. If an entitlement process applies to a work order, this field is populated.

### EntitlementProcessStartDateTime

- **Field API Name:** `ssot__EntitlementProcessStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date work order entered an entitlement process. If an entitlement process applies to a work order, this field is populated.

### GenerationMethodCode

- **Field API Name:** `ssot__GenerationMethodCode__c`
- **Data Type:** TEXT
- **Description:** WO generation method, Example: (1) Create Work Orders for Maintenance Plan with No Maintenance Asset; (2) Create 1 Work Order per Maintenance Asset.

### GeocodeAccuracy

- **Field API Name:** `ssot__GeocodeAccuracy__c`
- **Data Type:** TEXT
- **Description:** The accuracy level of the geocode for the address. Seefor details on geolocation compound fields.

### GrandTotalAmount

- **Field API Name:** `ssot__GrandTotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total price of the work order with tax added.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this WorkOrder record. Maximum size is 36 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated individual.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsClosed

- **Field API Name:** `ssot__IsClosed__c`
- **Data Type:** TEXT
- **Description:** Whether the work order is closed (true) or open (false).

### IsGeneratedFromMaintenancePlan

- **Field API Name:** `ssot__IsGeneratedFromMaintenancePlan__c`
- **Data Type:** TEXT
- **Description:** (Read Only) Indicates that the work order was generated from a maintenance plan (true), rather than manually created (false).

### IsMilestoneCountdownStopped

- **Field API Name:** `ssot__IsMilestoneCountdownStopped__c`
- **Data Type:** TEXT
- **Description:** Indicates that the milestone countdown was paused.

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_AddressId

- **Field API Name:** `KQ_AddressId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AddressId

### KQ_AssetId

- **Field API Name:** `KQ_AssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetId

### KQ_AssetWarrantyTermId

- **Field API Name:** `KQ_AssetWarrantyTermId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AssetWarrantyTermId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_ContractId

- **Field API Name:** `KQ_ContractId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContractId

### KQ_CreatedById

- **Field API Name:** `KQ_CreatedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CreatedById

### KQ_DurationUOMId

- **Field API Name:** `KQ_DurationUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DurationUOMId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LastModifiedById

- **Field API Name:** `KQ_LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastModifiedById

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_OperatingHoursId

- **Field API Name:** `KQ_OperatingHoursId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OperatingHoursId

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_ParentWorkOrderId

- **Field API Name:** `KQ_ParentWorkOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentWorkOrderId

### KQ_PriceBookId

- **Field API Name:** `KQ_PriceBookId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PriceBookId

### KQ_ProductServiceCampaignId

- **Field API Name:** `KQ_ProductServiceCampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductServiceCampaignId

### KQ_ProductServiceCampaignItemId

- **Field API Name:** `KQ_ProductServiceCampaignItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductServiceCampaignItemId

### KQ_ReturnOrderId

- **Field API Name:** `KQ_ReturnOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReturnOrderId

### KQ_ReturnOrderProductId

- **Field API Name:** `KQ_ReturnOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReturnOrderProductId

### KQ_RootWorkOrderId

- **Field API Name:** `KQ_RootWorkOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RootWorkOrderId

### KQ_WorkTypeId

- **Field API Name:** `KQ_WorkTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WorkTypeId

### LastModifiedById

- **Field API Name:** `ssot__LastModifiedById__c`
- **Data Type:** TEXT
- **Description:** User who most recently changed the record.

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### LineItemCount

- **Field API Name:** `ssot__LineItemCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of work order line items in the work order. Its label in the user interface isLine            Items.

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** The location associated with the work order. For example, a work site.

### MilestoneCountdownStopDateTime

- **Field API Name:** `ssot__MilestoneCountdownStopDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date the milestone countdown was paused.

### MilestoneStatusCode

- **Field API Name:** `ssot__MilestoneStatusCode__c`
- **Data Type:** TEXT
- **Description:** Milestone Status copied from the entitlement process.

### MinimumCrewSizeNumber

- **Field API Name:** `ssot__MinimumCrewSizeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The minimum crew size allowed for a crew assigned to the work order.

### OperatingHoursId

- **Field API Name:** `ssot__OperatingHoursId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Operating Hours related to the Work Order.

### OwnerId

- **Field API Name:** `ssot__OwnerId__c`
- **Data Type:** TEXT
- **Description:** The work order’s assigned owner.

### ParentWorkOrderId

- **Field API Name:** `ssot__ParentWorkOrderId__c`
- **Data Type:** TEXT
- **Description:** The work order’s parent work order, if it exists.

### PriceBookId

- **Field API Name:** `ssot__PriceBookId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated price book.

### ProcessType

- **Field API Name:** `ProcessType__c`
- **Data Type:** TEXT
- **Description:** Specifies the process type of the work order.

### ProductServiceCampaignId

- **Field API Name:** `ssot__ProductServiceCampaignId__c`
- **Data Type:** TEXT
- **Description:** The product service campaign associated with the work order.

### ProductServiceCampaignItemId

- **Field API Name:** `ssot__ProductServiceCampaignItemId__c`
- **Data Type:** TEXT
- **Description:** The product service campaign item associated with the work order.

### RecommendedCrewSizeNumber

- **Field API Name:** `ssot__RecommendedCrewSizeNumber__c`
- **Data Type:** DOUBLE
- **Description:** The recommended crew size allowed for a crew assigned to the work order.

### RecordTypeName

- **Field API Name:** `ssot__RecordTypeName__c`
- **Data Type:** TEXT
- **Description:** The record type associated with the work order.

### ReturnOrderId

- **Field API Name:** `ssot__ReturnOrderId__c`
- **Data Type:** TEXT
- **Description:** The return order associated with the work order.

### ReturnOrderProductId

- **Field API Name:** `ssot__ReturnOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Reference to the associated Return Order Item.

### RootWorkOrderId

- **Field API Name:** `ssot__RootWorkOrderId__c`
- **Data Type:** TEXT
- **Description:** The top-level work order in a work order hierarchy. Depending on where a work order lies in the hierarchy, its root can be the same as its parent. This field is read only.

### ServiceAppointmentCount

- **Field API Name:** `ssot__ServiceAppointmentCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of service appointments on the work order.

### ServiceReportLanguage

- **Field API Name:** `ssot__ServiceReportLanguage__c`
- **Data Type:** TEXT
- **Description:** The language used for all service reports and service report previews created for the work order, its service appointments, and its work order line items and their service appointments. If the field is blank, service reports are generated in the default language in Salesforce of the person creating the report.

### ServiceTerritoryId

- **Field API Name:** `ssot__ServiceTerritoryId__c`
- **Data Type:** TEXT
- **Description:** The service territory where the work order is taking place.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the work order goes into effect.

### SubjectText

- **Field API Name:** `ssot__SubjectText__c`
- **Data Type:** TEXT
- **Description:** Short Description of the Work Order.

### SubTotalAmount

- **Field API Name:** `ssot__SubTotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total of the work order line items' subtotals before discounts and taxes are applied.

### SuggestedMaintenanceDateTime

- **Field API Name:** `ssot__SuggestedMaintenanceDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the suggested maintenance date time.

### SystemModstamp

- **Field API Name:** `ssot__SystemModstamp__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was last modified by a user or by an automated process.

### TaxAmount

- **Field API Name:** `ssot__TaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total tax on the work order.

### TotalPriceAmount

- **Field API Name:** `ssot__TotalPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total of the work order line items' price after discounts but before tax is added.

### WorkOrderDate

- **Field API Name:** `ssot__WorkOrderDate__c`
- **Data Type:** DATEONLY
- **Description:** Date Work order was created.

### WorkOrderDurationSource

- **Field API Name:** `ssot__WorkOrderDurationSource__c`
- **Data Type:** TEXT
- **Description:** Duration Source associated with the Work Order.

### WorkOrderNumber

- **Field API Name:** `ssot__WorkOrderNumber__c`
- **Data Type:** TEXT
- **Description:** An eight-digit, auto-generated number that identifies the work order.

### WorkOrderPriority

- **Field API Name:** `ssot__WorkOrderPriority__c`
- **Data Type:** TEXT
- **Description:** Priority associated with the Work Order.

### WorkOrderStatus

- **Field API Name:** `ssot__WorkOrderStatus__c`
- **Data Type:** TEXT
- **Description:** Status associated with the Work Order.

### WorkOrderStatusCategory

- **Field API Name:** `ssot__WorkOrderStatusCategory__c`
- **Data Type:** TEXT
- **Description:** Status category associated with the Work Order.

### WorkTypeId

- **Field API Name:** `ssot__WorkTypeId__c`
- **Data Type:** TEXT
- **Description:** The work type associated with the work order. When a work type is selected, the work order automatically inherits the work type’s Duration, Duration Type, and required skills. If the Duration field for the work type is null, enter the duration value.
