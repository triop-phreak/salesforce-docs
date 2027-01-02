---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1307677c222039e6e26d3468f61d1f4fa5592be917e679460534e635956b6c2
title: SecuritiesHolding DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-securitiesholding_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-securitiesholding_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13b2b9bc9ea6184411313b34233a9a3d9eb2464f0821c51d79b5ecd4448e06ad
products:
  - Data 360
---
# SecuritiesHolding DLO Mappings

The SecuritiesHolding object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for SecuritiesHolding](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/SecuritiesHolding_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the FinancialHolding DMO Object
The SecuritiesHolding DLO is mapped to the [FinancialHolding DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-financialholdingdmo-dmo.md).


![Mapping diagram for SecuritiesHolding DLO to FinancialHolding DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/SecuritiesHolding_to_FinancialHoldingDmo_def_v3.svg '{"class": "image-lg"}')
* The SecuritiesHolding DLO field **Id** maps to the FinancialHolding DMO Object **Id** field.
* The SecuritiesHolding DLO field **Name** maps to the FinancialHolding DMO Object **NameInterfaceField** field.
* The SecuritiesHolding DLO field **Shares** maps to the FinancialHolding DMO Object **HoldingCount** field.
* The SecuritiesHolding DLO field **PurchasePrice** maps to the FinancialHolding DMO Object **PurchasePriceAmount** field.
* The SecuritiesHolding DLO field **MarketValue** maps to the FinancialHolding DMO Object **MarketValueAmount** field.
* The SecuritiesHolding DLO field **GainLoss** maps to the FinancialHolding DMO Object **GainLossAmount** field.
* The SecuritiesHolding DLO field **InvestmentStartDate** maps to the FinancialHolding DMO Object **OrderDateTime** field.
* The SecuritiesHolding DLO field **PercentChange** maps to the FinancialHolding DMO Object **ChangePercent** field.
* The SecuritiesHolding DLO field **AssetClass** maps to the FinancialHolding DMO Object **FinancialHoldingClass** field.
* The SecuritiesHolding DLO field **AssetCategory** maps to the FinancialHolding DMO Object **EquityCategory** field.
* The SecuritiesHolding DLO field **PrimaryOwnerId** maps to the FinancialHolding DMO Object **AccountId** field.
* The SecuritiesHolding DLO field **FinancialSecurityId** maps to the FinancialHolding DMO Object **FinancialSecurityId** field.
* The SecuritiesHolding DLO field **FinancialAccountId** maps to the FinancialHolding DMO Object **FinancialAccountId** field.
* The SecuritiesHolding DLO field **SourceSystemIdentifier** maps to the FinancialHolding DMO Object **SourceSystemIdentifier** field.
* The SecuritiesHolding DLO field **DataSource** maps to the FinancialHolding DMO Object **DataSourceId** field.
* The SecuritiesHolding DLO field **DataSourceObject** maps to the FinancialHolding DMO Object **DataSourceObjectId** field.
