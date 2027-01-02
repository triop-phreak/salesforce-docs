---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8c8824a688f48b26a2ab5b768cbc50bebe9709a2dec4974ae025e8d687ea8ec
title: Order DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-order_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-order_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7fffdfda3d81c1ad3e6842852b40844782ee004a5e3e4978e37cda281d9e1f18
products:
  - Data 360
---
# Order DLO Mappings

The Order object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Order](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Order_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ContactPointAddress DMO Object
The Order DLO is mapped to the [ContactPointAddress DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-contactpointaddressdmo-dmo.md).


![Mapping diagram for Order DLO to ContactPointAddress DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Order_to_ContactPointAddressDmo_def_v3.svg '{"class": "image-lg"}')
* The Order DLO field **BillingCity** maps to the ContactPointAddress DMO Object **CityId** field.
* The Order DLO field **BillingCountry** maps to the ContactPointAddress DMO Object **CountryId** field.
* The Order DLO field **BillingCountry** maps to the ContactPointAddress DMO Object **CountryName** field.
* The Order DLO field **BillingPostalCode** maps to the ContactPointAddress DMO Object **AddressLine1** field.
* The Order DLO field **BillingState** maps to the ContactPointAddress DMO Object **StateProvinceName** field.
* The Order DLO field **DataSource** maps to the ContactPointAddress DMO Object **DataSourceId** field.
* The Order DLO field **DataSourceObject** maps to the ContactPointAddress DMO Object **DataSourceObjectId** field.
* The Order DLO field **Id** maps to the ContactPointAddress DMO Object **Id** field.
* The Order DLO field **Id** maps to the ContactPointAddress DMO Object **PartyId** field.
* The Order DLO field **Status** maps to the ContactPointAddress DMO Object **IsActive** field.

## Mappings to the SalesOrder DMO Object
The Order DLO is mapped to the [SalesOrder DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-salesorderdmo-dmo.md).


![Mapping diagram for Order DLO to SalesOrder DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Order_to_SalesOrderDmo_def_v3.svg '{"class": "image-lg"}')
* The Order DLO field **AccountId** maps to the SalesOrder DMO Object **BillToAccountId** field.
* The Order DLO field **BillToContactId** maps to the SalesOrder DMO Object **BillToContactId** field.
* The Order DLO field **CreatedDate** maps to the SalesOrder DMO Object **CreatedDate** field.
* The Order DLO field **DataSourceObject** maps to the SalesOrder DMO Object **DataSourceObjectId** field.
* The Order DLO field **DataSource** maps to the SalesOrder DMO Object **DataSourceId** field.
* The Order DLO field **Description** maps to the SalesOrder DMO Object **Description** field.
* The Order DLO field **EffectiveDate** maps to the SalesOrder DMO Object **OrderStartDate** field.
* The Order DLO field **EndDate** maps to the SalesOrder DMO Object **OrderEndDate** field.
* The Order DLO field **Id** maps to the SalesOrder DMO Object **Id** field.
* The Order DLO field **LastModifiedDate** maps to the SalesOrder DMO Object **LastModifiedDate** field.
* The Order DLO field **Name** maps to the SalesOrder DMO Object **NameInterfaceField** field.
* The Order DLO field **OpportunityId** maps to the SalesOrder DMO Object **OpportunityId** field.
* The Order DLO field **OrderNumber** maps to the SalesOrder DMO Object **OrderNumber** field.
* The Order DLO field **OwnerId** maps to the SalesOrder DMO Object **OwnerUserId** field.
* The Order DLO field **Pricebook2Id** maps to the SalesOrder DMO Object **PricebookId** field.
* The Order DLO field **ShipToContactId** maps to the SalesOrder DMO Object **ShipToContactId** field.
* The Order DLO field **Status** maps to the SalesOrder DMO Object **SalesOrderStatusId** field.
* The Order DLO field **TotalAmount** maps to the SalesOrder DMO Object **TotalAmount** field.
* The Order DLO field **Type** maps to the SalesOrder DMO Object **SalesOrderTypeId** field.
* The Order DLO field **ActivatedDate** maps to the SalesOrder DMO Object **ActivatedDateTime** field.
* The Order DLO field **CustomerAuthorizedById** maps to the SalesOrder DMO Object **CustomerAuthorizedById** field.
* The Order DLO field **Quote** maps to the SalesOrder DMO Object **QuoteId** field.
* The Order DLO field **SalesAgreementId** maps to the SalesOrder DMO Object **SalesAgreementId** field.
