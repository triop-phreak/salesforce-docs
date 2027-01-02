---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e263eb0becaa6638d3f257897f1e8ff931b2cb4fca4fc46cefc316554ed9cf1c
title: Expense DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-expense_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-expense_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 622495d73a8600db1aff23a6fba1290ba9e992c8fca8037c18ddf4f7b31ca1a5
products:
  - Data 360
---
# Expense DLO Mappings

The Expense object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Expense](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Expense_obj_mappings_v2.svg '{"class": "image-lg"}')

## Mappings to the Expense DMO Object
The Expense DLO is mapped to the [Expense DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-expensedmo-dmo.md).


![Mapping diagram for Expense DLO to Expense DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Expense_to_ExpenseDmo_def_v2.svg '{"class": "image-lg"}')
* The Expense DLO field **Id** maps to the Expense DMO Object **Id** field.
* The Expense DLO field **DataSource** maps to the Expense DMO Object **DataSourceId** field.
* The Expense DLO field **DataSourceObject** maps to the Expense DMO Object **DataSourceObjectId** field.
* The Expense DLO field **ExpenseType** maps to the Expense DMO Object **ExpenseType** field.
* The Expense DLO field **Amount_Currency** maps to the Expense DMO Object **Amount** field.
* The Expense DLO field **TransactionDate_DateTime** maps to the Expense DMO Object **TransactionDateTime** field.
* The Expense DLO field **Description** maps to the Expense DMO Object **Description** field.
* The Expense DLO field **ExpenseStartDate_DateTime** maps to the Expense DMO Object **ExpenseStartDateTime** field.
* The Expense DLO field **ExpenseEndDate_DateTime** maps to the Expense DMO Object **ExpenseEndDateTime** field.
* The Expense DLO field **WorkOrderId** maps to the Expense DMO Object **WorkOrderId** field.
* The Expense DLO field **AccountId** maps to the Expense DMO Object **AccountId** field.
* The Expense DLO field **Title** maps to the Expense DMO Object **TitleName** field.
* The Expense DLO field **Quantity** maps to the Expense DMO Object **Quantity** field.
* The Expense DLO field **UnitPrice_Currency** maps to the Expense DMO Object **UnitPriceAmount** field.
* The Expense DLO field **Discount_Percent** maps to the Expense DMO Object **DiscountPercent** field.
* The Expense DLO field **Subtotal_Currency** maps to the Expense DMO Object **SubtotalAmount** field.
* The Expense DLO field **TotalPrice_Currency** maps to the Expense DMO Object **TotalPriceAmount** field.
* The Expense DLO field **ExpenseOriginId** maps to the Expense DMO Object **ExpenseOriginId** field.
* The Expense DLO field **ExpenseOrigin_Object** maps to the Expense DMO Object **ExpenseOriginObject** field.
* The Expense DLO field **RelatedExpenseTypeId** maps to the Expense DMO Object **RelatedExpenseTypeId** field.
* The Expense DLO field **SourceSystemName** maps to the Expense DMO Object **SourceSystemName** field.
* The Expense DLO field **SourceSystemIdentifier** maps to the Expense DMO Object **SourceSystemIdentifier** field.
* The Expense DLO field **EstimatedExpenseId** maps to the Expense DMO Object **EstimatedExpenseId** field.
* The Expense DLO field **ExpenseSystemIntegrationStatus** maps to the Expense DMO Object **ExpenseSystemIntegrationStatus** field.
* The Expense DLO field **Comments** maps to the Expense DMO Object **CommentsText** field.
* The Expense DLO field **IsAllocationUneven_boolean** maps to the Expense DMO Object **IsAllocationUneven** field.
* The Expense DLO field **ExpenseSystemIntegrationError** maps to the Expense DMO Object **ExpenseSysIntegErrorText** field.
* The Expense DLO field **ExternalSystemLastSyncDate** maps to the Expense DMO Object **ExternalSysLastSyncDateTime** field.
