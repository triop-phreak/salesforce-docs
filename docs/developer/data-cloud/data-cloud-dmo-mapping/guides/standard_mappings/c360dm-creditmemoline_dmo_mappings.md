---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed6372351d5d2fa957ee35090a960348c7b8093ef3e811dd333749d00c9230e5
title: CreditMemoLine DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-creditmemoline_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-creditmemoline_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 715b8588a619d163c5fd460fa5b00b6a395780841fa05ab2e4be4f2bc8424074
products:
  - Data 360
---
# CreditMemoLine DLO Mappings

The CreditMemoLine object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for CreditMemoLine](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CreditMemoLine_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the CreditMemoLine DMO Object
The CreditMemoLine DLO is mapped to the [CreditMemoLine DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-creditmemolinedmo-dmo.md).


![Mapping diagram for CreditMemoLine DLO to CreditMemoLine DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CreditMemoLine_to_CreditMemoLineDmo_def_v3.svg '{"class": "image-lg"}')
* The CreditMemoLine DLO field **AdjustmentAmount** maps to the CreditMemoLine DMO Object **AdjustmentAmount** field.
* The CreditMemoLine DLO field **Balance** maps to the CreditMemoLine DMO Object **BalanceAmount** field.
* The CreditMemoLine DLO field **BillingAddressId** maps to the CreditMemoLine DMO Object **ShippingAddressId** field.
* The CreditMemoLine DLO field **ChargeAmount** maps to the CreditMemoLine DMO Object **ChargeAmount** field.
* The CreditMemoLine DLO field **CorpCurrencyCnvChargeAmt** maps to the CreditMemoLine DMO Object **CorpCurrencyCnvChargeAmount** field.
* The CreditMemoLine DLO field **CorpCurrencyCnvTotalTaxAmt** maps to the CreditMemoLine DMO Object **CorpCurrencyCnvTotalTaxAmount** field.
* The CreditMemoLine DLO field **CreditMemoId** maps to the CreditMemoLine DMO Object **CreditMemoId** field.
* The CreditMemoLine DLO field **DataSource** maps to the CreditMemoLine DMO Object **DataSourceId** field.
* The CreditMemoLine DLO field **DataSourceObject** maps to the CreditMemoLine DMO Object **DataSourceObjectId** field.
* The CreditMemoLine DLO field **Description** maps to the CreditMemoLine DMO Object **Description** field.
* The CreditMemoLine DLO field **EndDateCustom** maps to the CreditMemoLine DMO Object **EndDate** field.
* The CreditMemoLine DLO field **Id** maps to the CreditMemoLine DMO Object **Id** field.
* The CreditMemoLine DLO field **LegalEntityAccountingPeriodId** maps to the CreditMemoLine DMO Object **LegalEntityAccountingPeriodId** field.
* The CreditMemoLine DLO field **LegalEntityId** maps to the CreditMemoLine DMO Object **LegalEntity** field.
* The CreditMemoLine DLO field **LineAmount** maps to the CreditMemoLine DMO Object **LineAmount** field.
* The CreditMemoLine DLO field **Name** maps to the CreditMemoLine DMO Object **NameInterfaceField** field.
* The CreditMemoLine DLO field **NetCreditsApplied** maps to the CreditMemoLine DMO Object **NetCreditsAppliedAmount** field.
* The CreditMemoLine DLO field **Product2Id** maps to the CreditMemoLine DMO Object **ProductId** field.
* The CreditMemoLine DLO field **ShippingAddressId** maps to the CreditMemoLine DMO Object **BillingAddressId** field.
* The CreditMemoLine DLO field **StartDateCustom** maps to the CreditMemoLine DMO Object **StartDate** field.
* The CreditMemoLine DLO field **Status** maps to the CreditMemoLine DMO Object **CreditMemoLineStatus** field.

## Mappings to the CreditMemo DMO Object
The CreditMemoLine DLO is mapped to the [CreditMemo DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-creditmemodmo-dmo.md).


![Mapping diagram for CreditMemoLine DLO to CreditMemo DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/CreditMemoLine_to_CreditMemoDmo_def_v3.svg '{"class": "image-lg"}')
* The CreditMemoLine DLO field **CreditMemoId** maps to the CreditMemo DMO Object **Id** field.
* The CreditMemoLine DLO field **DataSource** maps to the CreditMemo DMO Object **DataSourceId** field.
* The CreditMemoLine DLO field **DataSourceObject** maps to the CreditMemo DMO Object **DataSourceObjectId** field.
