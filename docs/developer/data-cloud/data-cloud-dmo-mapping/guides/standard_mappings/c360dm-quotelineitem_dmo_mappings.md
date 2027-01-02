---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af7e0f06005bbb38791a5bbd14dc8625710d5ab30a98aa25894c6317135556e6
title: QuoteLineItem DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-quotelineitem_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-quotelineitem_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 031e405ecb919067c81baeeee61bbc20a82de6d2d8c71bafbcef025f8b3c94b2
products:
  - Data 360
---
# QuoteLineItem DLO Mappings

The QuoteLineItem object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for QuoteLineItem](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/QuoteLineItem_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the QuoteProduct DMO Object
The QuoteLineItem DLO is mapped to the [QuoteProduct DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-quoteproductdmo-dmo.md).


![Mapping diagram for QuoteLineItem DLO to QuoteProduct DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/QuoteLineItem_to_QuoteProductDmo_def_v3.svg '{"class": "image-lg"}')
* The QuoteLineItem DLO field **Id** maps to the QuoteProduct DMO Object **Id** field.
* The QuoteLineItem DLO field **QuoteId** maps to the QuoteProduct DMO Object **QuoteId** field.
* The QuoteLineItem DLO field **Product2Id** maps to the QuoteProduct DMO Object **ProductId** field.
* The QuoteLineItem DLO field **Quantity** maps to the QuoteProduct DMO Object **QuotedQuantity** field.
* The QuoteLineItem DLO field **UnitPrice** maps to the QuoteProduct DMO Object **UnitPriceAmount** field.
* The QuoteLineItem DLO field **ListPrice** maps to the QuoteProduct DMO Object **ListPriceAmount** field.
* The QuoteLineItem DLO field **PricebookEntryId** maps to the QuoteProduct DMO Object **PriceBookEntryId** field.
* The QuoteLineItem DLO field **DataSourceObject** maps to the QuoteProduct DMO Object **DataSourceObjectId** field.
* The QuoteLineItem DLO field **DataSource** maps to the QuoteProduct DMO Object **DataSourceId** field.
* The QuoteLineItem DLO field **Description** maps to the QuoteProduct DMO Object **NameInterfaceField** field.
* The QuoteLineItem DLO field **SfdcOrganizationId** maps to the QuoteProduct DMO Object **InternalOrganizationId** field.
* The QuoteLineItem DLO field **cdp_sys_record_currency** maps to the QuoteProduct DMO Object **cdp_sys_record_currency** field.
