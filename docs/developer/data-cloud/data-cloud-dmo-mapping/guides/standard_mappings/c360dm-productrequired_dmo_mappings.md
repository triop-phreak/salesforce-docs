---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2d204e87cadf39a7b8b98ecde051c3353737d97ecf14490bd5c9141ec574c30
title: ProductRequired DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-productrequired_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-productrequired_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 762fd11ae949b12dbe2a73375fd6aa1104c78c3af39a804c42c0923289c426f1
products:
  - Data 360
---
# ProductRequired DLO Mappings

The ProductRequired object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ProductRequired](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProductRequired_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the RequiredProduct DMO Object
The ProductRequired DLO is mapped to the [RequiredProduct DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-requiredproductdmo-dmo.md).


![Mapping diagram for ProductRequired DLO to RequiredProduct DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProductRequired_to_RequiredProductDmo_def_v3.svg '{"class": "image-lg"}')
* The ProductRequired DLO field **CreatedById** maps to the RequiredProduct DMO Object **CreatedById** field.
* The ProductRequired DLO field **Id** maps to the RequiredProduct DMO Object **Id** field.
* The ProductRequired DLO field **DataSource** maps to the RequiredProduct DMO Object **DataSourceId** field.
* The ProductRequired DLO field **LastModifiedById** maps to the RequiredProduct DMO Object **LastModifiedById** field.
* The ProductRequired DLO field **ParentRecordId** maps to the RequiredProduct DMO Object **RelatedToId** field.
* The ProductRequired DLO field **Product2Id** maps to the RequiredProduct DMO Object **ProductId** field.
* The ProductRequired DLO field **CreatedDate** maps to the RequiredProduct DMO Object **CreatedDate** field.
* The ProductRequired DLO field **QuantityUnitOfMeasure** maps to the RequiredProduct DMO Object **QuantityUom** field.
* The ProductRequired DLO field **ParentRecordType** maps to the RequiredProduct DMO Object **RelatedToObject** field.
* The ProductRequired DLO field **ProductRequiredNumber** maps to the RequiredProduct DMO Object **RequiredProductNumber** field.
* The ProductRequired DLO field **QuantityRequired** maps to the RequiredProduct DMO Object **RequiredQuantity** field.
* The ProductRequired DLO field **DataSourceObject** maps to the RequiredProduct DMO Object **DataSourceObjectId** field.
* The ProductRequired DLO field **LastModifiedDate** maps to the RequiredProduct DMO Object **LastModifiedDate** field.
