---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf3fc955e995ea238a76218cc0e196fc654fa972fb4a0a8fc931459762d0cbde
title: ProductSellingModel DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-productsellingmodel_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-productsellingmodel_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7997dde33fdd9855a758c92fbfa172d6112cec7dc0f0c1fb27909450556ec789
products:
  - Data 360
---
# ProductSellingModel DLO Mappings

The ProductSellingModel object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for ProductSellingModel](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProductSellingModel_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the SalesModel DMO Object
The ProductSellingModel DLO is mapped to the [SalesModel DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-salesmodeldmo-dmo.md).


![Mapping diagram for ProductSellingModel DLO to SalesModel DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/ProductSellingModel_to_SalesModelDmo_def_v3.svg '{"class": "image-lg"}')
* The ProductSellingModel DLO field **DataSourceObject** maps to the SalesModel DMO Object **DataSourceObjectId** field.
* The ProductSellingModel DLO field **DataSource** maps to the SalesModel DMO Object **DataSourceId** field.
* The ProductSellingModel DLO field **Id** maps to the SalesModel DMO Object **Id** field.
* The ProductSellingModel DLO field **Name** maps to the SalesModel DMO Object **NameInterfaceField** field.
* The ProductSellingModel DLO field **PricingTerm** maps to the SalesModel DMO Object **PricingTerm** field.
* The ProductSellingModel DLO field **PricingTermUnit** maps to the SalesModel DMO Object **PricingTermUnitOfMeasureId** field.
* The ProductSellingModel DLO field **SellingModelType** maps to the SalesModel DMO Object **SalesModelType** field.
* The ProductSellingModel DLO field **Status** maps to the SalesModel DMO Object **SalesModelStatus** field.
