---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4dfb22748a749eca2f594cb09df48cf38ac4cc66987ef08628fe2c86ad1bf32
title: MngEventBudget DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-mngeventbudget_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-mngeventbudget_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 996947bdc0663fb2c9b5ab90e961cb05c54c9145b5123a4f5f30f9f139594c71
products:
  - Data 360
---
# MngEventBudget DLO Mappings

The MngEventBudget object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for MngEventBudget](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MngEventBudget_obj_mappings_v2.svg '{"class": "image-lg"}')

## Mappings to the MngEventBudget DMO Object
The MngEventBudget DLO is mapped to the [MngEventBudget DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-managedeventbudgetdmo-dmo.md).


![Mapping diagram for MngEventBudget DLO to MngEventBudget DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/MngEventBudget_to_ManagedEventBudgetDmo_def_v2.svg '{"class": "image-lg"}')
* The MngEventBudget DLO field **Id** maps to the MngEventBudget DMO Object **Id** field.
* The MngEventBudget DLO field **DataSource** maps to the MngEventBudget DMO Object **DataSourceId** field.
* The MngEventBudget DLO field **DataSourceObject** maps to the MngEventBudget DMO Object **DataSourceObjectId** field.
* The MngEventBudget DLO field **MngEventId** maps to the MngEventBudget DMO Object **MngEventId** field.
* The MngEventBudget DLO field **BudgetId** maps to the MngEventBudget DMO Object **BudgetId** field.
* The MngEventBudget DLO field **AllocatedAmount_Currency** maps to the MngEventBudget DMO Object **AllocatedAmount** field.
* The MngEventBudget DLO field **TotalEstimatedExpenseAmount_Currency** maps to the MngEventBudget DMO Object **TotalEstimatedExpenseAmount** field.
* The MngEventBudget DLO field **TotalActualExpenseAmount_Currency** maps to the MngEventBudget DMO Object **TotalActualExpenseAmount** field.
