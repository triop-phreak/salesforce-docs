---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fe6063ea40871aabc5dfd327a135b1582c5489d3270ab5f2ed15da21f495884
title: PaymentMethod DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-paymentmethod_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-paymentmethod_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64b38ca3a6b8cd30c1d93251e6f299616e54ea979e06891fb72b468d119b41c2
products:
  - Data 360
---
# PaymentMethod DLO Mappings

The PaymentMethod object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for PaymentMethod](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PaymentMethod_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the PaymentMethod DMO Object
The PaymentMethod DLO is mapped to the [PaymentMethod DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-paymentmethoddmo-dmo.md).


![Mapping diagram for PaymentMethod DLO to PaymentMethod DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/PaymentMethod_to_PaymentMethodDmo_def_v3.svg '{"class": "image-lg"}')
* The PaymentMethod DLO field **Id** maps to the PaymentMethod DMO Object **Id** field.
* The PaymentMethod DLO field **DataSource** maps to the PaymentMethod DMO Object **DataSourceId** field.
* The PaymentMethod DLO field **AccountId** maps to the PaymentMethod DMO Object **AccountId** field.
* The PaymentMethod DLO field **Status** maps to the PaymentMethod DMO Object **PaymentMethodStatus** field.
* The PaymentMethod DLO field **DataSourceObject** maps to the PaymentMethod DMO Object **DataSourceObjectId** field.
