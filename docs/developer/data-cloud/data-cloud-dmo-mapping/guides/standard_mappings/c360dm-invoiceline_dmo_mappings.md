---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27d61ce3582519b2e3790e2b5a84fe1d06362c4d4ac4fb96c80e0e05e7be8106
title: InvoiceLine DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-invoiceline_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-invoiceline_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96710e2a57b0d08f947949f30290042f933ea57c080f366b5ba81169542fef65
products:
  - Data 360
---
# InvoiceLine DLO Mappings

The InvoiceLine object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for InvoiceLine](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/InvoiceLine_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the InvoiceLine DMO Object
The InvoiceLine DLO is mapped to the [InvoiceLine DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-invoicelinedmo-dmo.md).


![Mapping diagram for InvoiceLine DLO to InvoiceLine DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/InvoiceLine_to_InvoiceLineDmo_def_v3.svg '{"class": "image-lg"}')
* The InvoiceLine DLO field **AdjustmentAmount** maps to the InvoiceLine DMO Object **AdjustmentAmount** field.
* The InvoiceLine DLO field **AdjustmentAmountWithTax** maps to the InvoiceLine DMO Object **AdjustmentWithTaxAmount** field.
* The InvoiceLine DLO field **AdjustmentTaxAmount** maps to the InvoiceLine DMO Object **AdjustmentTaxAmount** field.
* The InvoiceLine DLO field **Balance** maps to the InvoiceLine DMO Object **BalanceAmount** field.
* The InvoiceLine DLO field **BillingAddressId** maps to the InvoiceLine DMO Object **ShippingAddressId** field.
* The InvoiceLine DLO field **BillingScheduleGroupId** maps to the InvoiceLine DMO Object **BillingScheduleGroupId** field.
* The InvoiceLine DLO field **BillingScheduleId** maps to the InvoiceLine DMO Object **BillingScheduleId** field.
* The InvoiceLine DLO field **ChargeAmount** maps to the InvoiceLine DMO Object **ChargeAmount** field.
* The InvoiceLine DLO field **ChargeAmountWithTax** maps to the InvoiceLine DMO Object **ChargeWithTaxAmount** field.
* The InvoiceLine DLO field **ChargeConvertedNegAmount** maps to the InvoiceLine DMO Object **ChargeConvertedNegAmount** field.
* The InvoiceLine DLO field **ChargeTaxAmount** maps to the InvoiceLine DMO Object **ChargeTaxAmount** field.
* The InvoiceLine DLO field **ConvertedNegAmount** maps to the InvoiceLine DMO Object **ConvertedNegAmount** field.
* The InvoiceLine DLO field **CorpCurrencyCnvChargeAmt** maps to the InvoiceLine DMO Object **CorpCurrencyCnvChargeAmount** field.
* The InvoiceLine DLO field **DataSource** maps to the InvoiceLine DMO Object **DataSourceId** field.
* The InvoiceLine DLO field **DataSourceObject** maps to the InvoiceLine DMO Object **DataSourceObjectId** field.
* The InvoiceLine DLO field **Description** maps to the InvoiceLine DMO Object **Description** field.
* The InvoiceLine DLO field **GroupingKey** maps to the InvoiceLine DMO Object **GroupingKey** field.
* The InvoiceLine DLO field **HasMultipleItems** maps to the InvoiceLine DMO Object **HasMultipleItemsText** field.
* The InvoiceLine DLO field **Id** maps to the InvoiceLine DMO Object **Id** field.
* The InvoiceLine DLO field **InvoiceId** maps to the InvoiceLine DMO Object **Invoice** field.
* The InvoiceLine DLO field **InvoiceLineEndDateCustom** maps to the InvoiceLine DMO Object **InvoiceLineEndDate** field.
* The InvoiceLine DLO field **InvoiceLineReference** maps to the InvoiceLine DMO Object **InvoiceLineReferenceText** field.
* The InvoiceLine DLO field **InvoiceLineStartDateCustom** maps to the InvoiceLine DMO Object **InvoiceLineStartDate** field.
* The InvoiceLine DLO field **LegalEntityAccountingPeriodId** maps to the InvoiceLine DMO Object **LegalEntityAccountingPeriodId** field.
* The InvoiceLine DLO field **LegalEntityId** maps to the InvoiceLine DMO Object **LegalEntityId** field.
* The InvoiceLine DLO field **LineAmount** maps to the InvoiceLine DMO Object **LineAmount** field.
* The InvoiceLine DLO field **NetCreditsApplied** maps to the InvoiceLine DMO Object **NetCreditsAppliedAmount** field.
* The InvoiceLine DLO field **Product2Id** maps to the InvoiceLine DMO Object **ProductId** field.
* The InvoiceLine DLO field **Quantity** maps to the InvoiceLine DMO Object **Quantity** field.
* The InvoiceLine DLO field **ReferenceEntityItemId** maps to the InvoiceLine DMO Object **ReferenceEntityItem** field.
* The InvoiceLine DLO field **ShippingAddressId** maps to the InvoiceLine DMO Object **BillingAddressId** field.
* The InvoiceLine DLO field **TaxAmount** maps to the InvoiceLine DMO Object **TaxAmount** field.
* The InvoiceLine DLO field **TaxTreatmentId** maps to the InvoiceLine DMO Object **TaxTreatmentId** field.
* The InvoiceLine DLO field **Type** maps to the InvoiceLine DMO Object **InvoiceLineType** field.
* The InvoiceLine DLO field **UnitOfMeasureId** maps to the InvoiceLine DMO Object **UnitOfMeasureId** field.
* The InvoiceLine DLO field **UnitPrice** maps to the InvoiceLine DMO Object **UnitPriceAmount** field.
