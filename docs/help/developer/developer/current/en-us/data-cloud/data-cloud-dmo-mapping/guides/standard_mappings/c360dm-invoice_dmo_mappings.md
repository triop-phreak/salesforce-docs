---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d12e5a2b0f9c35e57d402a312e71f4e6943036fbbb6bc65f0f89140347253eb
title: Invoice DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-invoice_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-invoice_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d3d9454f2540ba2fe4a7f20a3bebe7a3c296d43e67377727f1d4a8b262f131e
products:
  - Data 360
---
# Invoice DLO Mappings

The Invoice object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for Invoice](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Invoice_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the Invoice DMO Object
The Invoice DLO is mapped to the [Invoice DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-invoicedmo-dmo.md).


![Mapping diagram for Invoice DLO to Invoice DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/Invoice_to_InvoiceDmo_def_v3.svg '{"class": "image-lg"}')
* The Invoice DLO field **AppType** maps to the Invoice DMO Object **InvoiceAppType** field.
* The Invoice DLO field **Balance** maps to the Invoice DMO Object **BalanceAmount** field.
* The Invoice DLO field **BillToContactId** maps to the Invoice DMO Object **BillToContactId** field.
* The Invoice DLO field **BillingAccountId** maps to the Invoice DMO Object **BillingAccountId** field.
* The Invoice DLO field **CorpCrcyCnvTotAmtWithTax** maps to the Invoice DMO Object **CorpCrcyCnvTotWithTaxAmount** field.
* The Invoice DLO field **CreatedById** maps to the Invoice DMO Object **CreatedById** field.
* The Invoice DLO field **CreatedDate** maps to the Invoice DMO Object **CreatedDate** field.
* The Invoice DLO field **CreationMode** maps to the Invoice DMO Object **CreationMode** field.
* The Invoice DLO field **DataSource** maps to the Invoice DMO Object **DataSourceId** field.
* The Invoice DLO field **DataSourceObject** maps to the Invoice DMO Object **DataSourceObjectId** field.
* The Invoice DLO field **DaysInvoiceOpen** maps to the Invoice DMO Object **DaysInvoiceOpenNumber** field.
* The Invoice DLO field **DaysInvoiceOverdue** maps to the Invoice DMO Object **DaysInvoiceOverdueNumber** field.
* The Invoice DLO field **Description** maps to the Invoice DMO Object **Description** field.
* The Invoice DLO field **DocumentNumber** maps to the Invoice DMO Object **NameInterfaceField** field.
* The Invoice DLO field **DueDateCustom** maps to the Invoice DMO Object **DueDate** field.
* The Invoice DLO field **FullSettlementDateCustom** maps to the Invoice DMO Object **FullSettlementDate** field.
* The Invoice DLO field **GroupingKey** maps to the Invoice DMO Object **GroupingKeyText** field.
* The Invoice DLO field **Id** maps to the Invoice DMO Object **Id** field.
* The Invoice DLO field **InvoiceBatchRunId** maps to the Invoice DMO Object **InvoiceBatchRunId** field.
* The Invoice DLO field **InvoiceDateCustom** maps to the Invoice DMO Object **InvoiceDate** field.
* The Invoice DLO field **InvoiceNumber** maps to the Invoice DMO Object **InvoiceNumber** field.
* The Invoice DLO field **InvoiceReference** maps to the Invoice DMO Object **InvoiceReferenceText** field.
* The Invoice DLO field **IsBillingScheduleGroupSkipped** maps to the Invoice DMO Object **IsBillingScheduleGroupSkipped** field.
* The Invoice DLO field **LastModifiedById** maps to the Invoice DMO Object **LastModifiedById** field.
* The Invoice DLO field **LastModifiedDate** maps to the Invoice DMO Object **LastModifiedDate** field.
* The Invoice DLO field **NetCreditsApplied** maps to the Invoice DMO Object **NetCreditsAppliedAmount** field.
* The Invoice DLO field **NetPaymentsApplied** maps to the Invoice DMO Object **NetPaymentsAppliedAmount** field.
* The Invoice DLO field **PaymentTermId** maps to the Invoice DMO Object **PaymentTermId** field.
* The Invoice DLO field **PostedDateCustom** maps to the Invoice DMO Object **PostedDate** field.
* The Invoice DLO field **ReferenceEntityId** maps to the Invoice DMO Object **ReferenceEntityId** field.
* The Invoice DLO field **SettlementLevel** maps to the Invoice DMO Object **InvoiceSettlementLevel** field.
* The Invoice DLO field **SettlementStatus** maps to the Invoice DMO Object **SettlementStatus** field.
* The Invoice DLO field **Status** maps to the Invoice DMO Object **InvoiceStatus** field.
* The Invoice DLO field **TotalAdjustmentAmount** maps to the Invoice DMO Object **TotalAdjustmentAmount** field.
* The Invoice DLO field **TotalAdjustmentAmountWithTax** maps to the Invoice DMO Object **TotalAdjustmentWithTaxAmount** field.
* The Invoice DLO field **TotalAdjustmentTaxAmount** maps to the Invoice DMO Object **TotalAdjustmentTaxAmount** field.
* The Invoice DLO field **TotalAmount** maps to the Invoice DMO Object **TotalAmount** field.
* The Invoice DLO field **TotalAmountWithTax** maps to the Invoice DMO Object **TotalWithTaxAmount** field.
* The Invoice DLO field **TotalChargeAmount** maps to the Invoice DMO Object **TotalChargeAmount** field.
* The Invoice DLO field **TotalChargeAmountWithTax** maps to the Invoice DMO Object **TotalChargeWithTaxAmount** field.
* The Invoice DLO field **TotalChargeTaxAmount** maps to the Invoice DMO Object **TotalChargeTaxAmount** field.
* The Invoice DLO field **TotalConvertedNegAmount** maps to the Invoice DMO Object **TotalConvertedNegAmount** field.
* The Invoice DLO field **TotalTaxAmount** maps to the Invoice DMO Object **TotalTaxAmount** field.
