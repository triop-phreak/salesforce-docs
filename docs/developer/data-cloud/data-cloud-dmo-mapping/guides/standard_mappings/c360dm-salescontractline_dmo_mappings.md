---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ea5d9e764f25325ace5412b73b82d434b04d0202b7da39c8b029433cf78d1ea
title: SalesContractLine DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-salescontractline_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-salescontractline_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da0c961b2f2a35822af837aab30382cb732b97b973f7cb403d742c433eb16b05
products:
  - Data 360
---
# SalesContractLine DLO Mappings

The SalesContractLine object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for SalesContractLine](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/SalesContractLine_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the ContractLine DMO Object
The SalesContractLine DLO is mapped to the [ContractLine DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-contractlinedmo-dmo.md).


![Mapping diagram for SalesContractLine DLO to ContractLine DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/SalesContractLine_to_ContractLineDmo_def_v3.svg '{"class": "image-lg"}')
* The SalesContractLine DLO field **Id** maps to the ContractLine DMO Object **Id** field.
* The SalesContractLine DLO field **DataSource** maps to the ContractLine DMO Object **DataSourceId** field.
* The SalesContractLine DLO field **DataSourceObject** maps to the ContractLine DMO Object **DataSourceObjectId** field.
* The SalesContractLine DLO field **Name** maps to the ContractLine DMO Object **Name** field.
* The SalesContractLine DLO field **ContractId** maps to the ContractLine DMO Object **ContractId** field.
* The SalesContractLine DLO field **LineItemNumber** maps to the ContractLine DMO Object **LineItemNumber** field.
* The SalesContractLine DLO field **Description** maps to the ContractLine DMO Object **Description** field.
* The SalesContractLine DLO field **EffectiveStartDateTime** maps to the ContractLine DMO Object **StartDateTime** field.
* The SalesContractLine DLO field **EffectiveEndDateTime** maps to the ContractLine DMO Object **EndDateTime** field.
* The SalesContractLine DLO field **Product2Id** maps to the ContractLine DMO Object **ProductId** field.
* The SalesContractLine DLO field **Quantity** maps to the ContractLine DMO Object **ProductQuantity** field.
* The SalesContractLine DLO field **TotalPrice** maps to the ContractLine DMO Object **TotalPriceAmount** field.
* The SalesContractLine DLO field **UnitPrice** maps to the ContractLine DMO Object **UnitPriceAmount** field.
* The SalesContractLine DLO field **Status** maps to the ContractLine DMO Object **ContractLineStatus** field.
* The SalesContractLine DLO field **OriginalLineItem** maps to the ContractLine DMO Object **ParentContractLineId** field.
* The SalesContractLine DLO field **CreatedById** maps to the ContractLine DMO Object **CreatedById** field.
* The SalesContractLine DLO field **CreatedDate** maps to the ContractLine DMO Object **CreatedDate** field.
* The SalesContractLine DLO field **LastModifiedById** maps to the ContractLine DMO Object **LastModifiedById** field.
* The SalesContractLine DLO field **LastModifiedDate** maps to the ContractLine DMO Object **LastModifiedDate** field.
* The SalesContractLine DLO field **SystemModstamp** maps to the ContractLine DMO Object **SystemModstamp** field.
* The SalesContractLine DLO field **SupplierProductId** maps to the ContractLine DMO Object **SupplierProductId** field.
* The SalesContractLine DLO field **AssociatedLocationId** maps to the ContractLine DMO Object **AssociatedLocationId** field.
