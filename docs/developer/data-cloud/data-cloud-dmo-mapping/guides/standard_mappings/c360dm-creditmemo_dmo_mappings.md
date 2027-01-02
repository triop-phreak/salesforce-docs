---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6128ffc8511a193bbeb03c4d5d3131942f6ded25f702433828a0dccaab84a9f
title: CreditMemo DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-creditmemo_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-creditmemo_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64f80b536a564c3e2225576adc010060521ddd4ac39647dedf3728204575e276
products:
  - Data 360
---
# CreditMemo DLO Mappings

The CreditMemo object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for CreditMemo](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CreditMemo_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the CreditMemo DMO Object
The CreditMemo DLO is mapped to the [CreditMemo DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-creditmemodmo-dmo.md).


![Mapping diagram for CreditMemo DLO to CreditMemo DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CreditMemo_to_CreditMemoDmo_def_v3.svg '{"class": "image-lg"}')
* The CreditMemo DLO field **Balance** maps to the CreditMemo DMO Object **BalanceAmount** field.
* The CreditMemo DLO field **BillToContactId** maps to the CreditMemo DMO Object **BillToContact** field.
* The CreditMemo DLO field **BillingAccountId** maps to the CreditMemo DMO Object **BillingAccountId** field.
* The CreditMemo DLO field **CorpCrcyCnvTotAmtWithTax** maps to the CreditMemo DMO Object **CorpCrcyCnvTotWithTaxAmount** field.
* The CreditMemo DLO field **CreationMode** maps to the CreditMemo DMO Object **CreditMemoCreationMode** field.
* The CreditMemo DLO field **CreditDateCustom** maps to the CreditMemo DMO Object **CreditDate** field.
* The CreditMemo DLO field **CreditMemoNumber** maps to the CreditMemo DMO Object **CreditMemoNumberText** field.
* The CreditMemo DLO field **DataSource** maps to the CreditMemo DMO Object **DataSourceId** field.
* The CreditMemo DLO field **DataSourceObject** maps to the CreditMemo DMO Object **DataSourceObjectId** field.
* The CreditMemo DLO field **Description** maps to the CreditMemo DMO Object **Description** field.
* The CreditMemo DLO field **DocumentNumber** maps to the CreditMemo DMO Object **CreditMemoName** field.
* The CreditMemo DLO field **EffectiveDateCustom** maps to the CreditMemo DMO Object **EffectiveDate** field.
* The CreditMemo DLO field **ExternalReference** maps to the CreditMemo DMO Object **ExternalReferenceText** field.
* The CreditMemo DLO field **ExternalReferenceDataSource** maps to the CreditMemo DMO Object **ExternalReferenceDataSourceText** field.
* The CreditMemo DLO field **Id** maps to the CreditMemo DMO Object **Id** field.
* The CreditMemo DLO field **NetCreditsApplied** maps to the CreditMemo DMO Object **NetCreditsAppliedAmount** field.
* The CreditMemo DLO field **ReferenceEntityId** maps to the CreditMemo DMO Object **ReferenceObject** field.
* The CreditMemo DLO field **SettlementLevel** maps to the CreditMemo DMO Object **CreditMemoSettlementLevel** field.
* The CreditMemo DLO field **SourceAction** maps to the CreditMemo DMO Object **CreditMemoSourceAction** field.
* The CreditMemo DLO field **Status** maps to the CreditMemo DMO Object **CreditMemoStatus** field.
* The CreditMemo DLO field **TotalAdjustmentAmount** maps to the CreditMemo DMO Object **TotalAdjustmentAmount** field.
* The CreditMemo DLO field **TotalAmount** maps to the CreditMemo DMO Object **TotalAmount** field.
* The CreditMemo DLO field **TotalAmountWithTax** maps to the CreditMemo DMO Object **TotalWithTaxAmount** field.
* The CreditMemo DLO field **TotalChargeAmount** maps to the CreditMemo DMO Object **TotalChargeAmount** field.
* The CreditMemo DLO field **TotalTaxAmount** maps to the CreditMemo DMO Object **TotalTaxAmount** field.
