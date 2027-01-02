---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 698a832b1523405c6cceb25e1762953c22daceb84a5f57f7131487d24b274c6e
title: Budget DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-budget_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-budget_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a56465e4637dc5ba2ac7a0cc7366b4a2e5447e140031ad897979b67a68fdc233
products:
  - Data 360
---
# Budget DLO Mappings

The Budget object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Budget](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Budget_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Budget DMO Object
The Budget DLO is mapped to the [Budget DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-budgetdmo-dmo.md).


![Mapping diagram for Budget DLO to Budget DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Budget_to_BudgetDmo_def_v3.svg '{"class": "image-lg"}')
* The Budget DLO field **AccountId** maps to the Budget DMO Object **AccountId** field.
* The Budget DLO field **Description** maps to the Budget DMO Object **Description** field.
* The Budget DLO field **Id** maps to the Budget DMO Object **Id** field.
* The Budget DLO field **IsSubmitted** maps to the Budget DMO Object **IsSubmitted** field.
* The Budget DLO field **Name** maps to the Budget DMO Object **NameInterfaceField** field.
* The Budget DLO field **ParentBudgetId** maps to the Budget DMO Object **ParentBudgetId** field.
* The Budget DLO field **PeriodEndDateOnly** maps to the Budget DMO Object **PeriodEndDate** field.
* The Budget DLO field **PeriodName** maps to the Budget DMO Object **PeriodName** field.
* The Budget DLO field **PeriodStartDateOnly** maps to the Budget DMO Object **PeriodStartDate** field.
* The Budget DLO field **ProgramId** maps to the Budget DMO Object **ProgramId** field.
* The Budget DLO field **Quantity** maps to the Budget DMO Object **Quantity** field.
* The Budget DLO field **Amount** maps to the Budget DMO Object **TotalBudgetAmount** field.
