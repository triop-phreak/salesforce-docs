---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd1077be6e4f1baa37a3a441aacf8b6e57c06208c0fcb3c41bc019a2abefe448
title: EstimatedExpense DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-estimatedexpense_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-estimatedexpense_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7332bada04bc966536a31e7e8068400958d6414bdd3b3dc976996bf5f8db2821
products:
  - Data 360
---
# EstimatedExpense DLO Mappings

The EstimatedExpense object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for EstimatedExpense](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/EstimatedExpense_obj_mappings_v2.svg '{"class": "image-lg"}')

## Mappings to the EstimatedExpense DMO Object
The EstimatedExpense DLO is mapped to the [EstimatedExpense DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-estimatedexpensedmo-dmo.md).


![Mapping diagram for EstimatedExpense DLO to EstimatedExpense DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/EstimatedExpense_to_EstimatedExpenseDmo_def_v2.svg '{"class": "image-lg"}')
* The EstimatedExpense DLO field **Id** maps to the EstimatedExpense DMO Object **Id** field.
* The EstimatedExpense DLO field **DataSource** maps to the EstimatedExpense DMO Object **DataSourceId** field.
* The EstimatedExpense DLO field **DataSourceObject** maps to the EstimatedExpense DMO Object **DataSourceObjectId** field.
* The EstimatedExpense DLO field **Amount_Currency** maps to the EstimatedExpense DMO Object **Amount** field.
* The EstimatedExpense DLO field **ExpenseSource_Object** maps to the EstimatedExpense DMO Object **ExpenseSourceObject** field.
* The EstimatedExpense DLO field **ExpenseSourceId** maps to the EstimatedExpense DMO Object **ExpenseSourceId** field.
* The EstimatedExpense DLO field **ExpenseTypeId** maps to the EstimatedExpense DMO Object **ExpenseTypeId** field.
* The EstimatedExpense DLO field **UnitPrice_Currency** maps to the EstimatedExpense DMO Object **UnitPriceAmount** field.
* The EstimatedExpense DLO field **Status** maps to the EstimatedExpense DMO Object **Status** field.
* The EstimatedExpense DLO field **Quantity** maps to the EstimatedExpense DMO Object **Quantity** field.
* The EstimatedExpense DLO field **Description** maps to the EstimatedExpense DMO Object **Description** field.
* The EstimatedExpense DLO field **IsAllocationUneven_boolean** maps to the EstimatedExpense DMO Object **IsAllocationUneven** field.
