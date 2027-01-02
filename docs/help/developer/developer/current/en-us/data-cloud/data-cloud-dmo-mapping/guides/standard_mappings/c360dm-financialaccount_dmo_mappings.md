---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42e0a1bd836aef99232a3b830f77cbb74192c918d310d653b96ee142366ad3f7
title: FinancialAccount DLO Mappings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/standard_mappings/c360dm-financialaccount_dmo_mappings.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-financialaccount_dmo_mappings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 96ea7abf0780a9f4ceed6072035745c1f6fa9a2be89ab74bb9fd6d0963b8e9f7
products:
  - Data 360
---
# FinancialAccount DLO Mappings

The FinancialAccount object is a Salesforce standard object that you can ingest and map to Data Model Objects (DMOs) for use in Data Cloud-powered features and agents.

![Object Mapping Diagram for FinancialAccount](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FinancialAccount_obj_mappings_v3.svg '{"class": "image-lg"}')

## Mappings to the FinancialAccount DMO Object
The FinancialAccount DLO is mapped to the [FinancialAccount DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-financialaccountdmo-dmo.md).


![Mapping diagram for FinancialAccount DLO to FinancialAccount DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FinancialAccount_to_FinancialAccountDmo_def_v3.svg '{"class": "image-lg"}')
* The FinancialAccount DLO field **ClosingDate_DateFormat** maps to the FinancialAccount DMO Object **CloseDate** field.
* The FinancialAccount DLO field **Id** maps to the FinancialAccount DMO Object **Id** field.
* The FinancialAccount DLO field **IsHeldAway** maps to the FinancialAccount DMO Object **IsHeldAway** field.
* The FinancialAccount DLO field **IsManaged** maps to the FinancialAccount DMO Object **IsManaged** field.
* The FinancialAccount DLO field **Name** maps to the FinancialAccount DMO Object **NameInterfaceField** field.
* The FinancialAccount DLO field **OpeningDate_DateFormat** maps to the FinancialAccount DMO Object **OpenDate** field.
* The FinancialAccount DLO field **Status** maps to the FinancialAccount DMO Object **FinancialAccountStatus** field.
* The FinancialAccount DLO field **Type** maps to the FinancialAccount DMO Object **FinancialAccountType** field.
* The FinancialAccount DLO field **DataSource** maps to the FinancialAccount DMO Object **DataSourceId** field.
* The FinancialAccount DLO field **DataSourceObject** maps to the FinancialAccount DMO Object **DataSourceObjectId** field.
* The FinancialAccount DLO field **Id** maps to the FinancialAccount DMO Object **CardAccountId** field.
* The FinancialAccount DLO field **Id** maps to the FinancialAccount DMO Object **DepositAccountId** field.
* The FinancialAccount DLO field **Id** maps to the FinancialAccount DMO Object **InvestmentAccountId** field.
* The FinancialAccount DLO field **Id** maps to the FinancialAccount DMO Object **LoanAccountId** field.
* The FinancialAccount DLO field **CreatedDate** maps to the FinancialAccount DMO Object **CreatedDate** field.
* The FinancialAccount DLO field **LastModifiedDate** maps to the FinancialAccount DMO Object **LastModifiedDate** field.
* The FinancialAccount DLO field **OwnerId** maps to the FinancialAccount DMO Object **OwnerId** field.
* The FinancialAccount DLO field **SourceSystemIdentifier** maps to the FinancialAccount DMO Object **FinancialAccountSourceIdentifier** field.

## Mappings to the FinancialAccountInterestRate DMO Object
The FinancialAccount DLO is mapped to the [FinancialAccountInterestRate DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-financialaccountinterestratedmo-dmo.md).


![Mapping diagram for FinancialAccount DLO to FinancialAccountInterestRate DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FinancialAccount_to_FinancialAccountInterestRateDmo_def_v3.svg '{"class": "image-lg"}')
* The FinancialAccount DLO field **Id** maps to the FinancialAccountInterestRate DMO Object **FinancialAccountId** field.
* The FinancialAccount DLO field **Id** maps to the FinancialAccountInterestRate DMO Object **Id** field.
* The FinancialAccount DLO field **InterestRate** maps to the FinancialAccountInterestRate DMO Object **InterestRatePercent** field.
* The FinancialAccount DLO field **DataSource** maps to the FinancialAccountInterestRate DMO Object **DataSourceId** field.
* The FinancialAccount DLO field **DataSourceObject** maps to the FinancialAccountInterestRate DMO Object **DataSourceObjectId** field.

## Mappings to the LoanAccount DMO Object
The FinancialAccount DLO is mapped to the [LoanAccount DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-loanaccountdmo-dmo.md).


![Mapping diagram for FinancialAccount DLO to LoanAccount DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FinancialAccount_to_LoanAccountDmo_def_v3.svg '{"class": "image-lg"}')
* The FinancialAccount DLO field **Id** maps to the LoanAccount DMO Object **FinancialAccountId** field.
* The FinancialAccount DLO field **Id** maps to the LoanAccount DMO Object **Id** field.
* The FinancialAccount DLO field **Term** maps to the LoanAccount DMO Object **LoanTermMonthsNumber** field.

## Mappings to the FinancialAccountFee DMO Object
The FinancialAccount DLO is mapped to the [FinancialAccountFee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-financialaccountfeedmo-dmo.md).


![Mapping diagram for FinancialAccount DLO to FinancialAccountFee DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FinancialAccount_to_FinancialAccountFeeDmo_def_v3.svg '{"class": "image-lg"}')
* The FinancialAccount DLO field **DataSource** maps to the FinancialAccountFee DMO Object **DataSourceId** field.
* The FinancialAccount DLO field **DataSourceObject** maps to the FinancialAccountFee DMO Object **DataSourceObjectId** field.
* The FinancialAccount DLO field **Id** maps to the FinancialAccountFee DMO Object **FinancialAccountId** field.
* The FinancialAccount DLO field **Id** maps to the FinancialAccountFee DMO Object **Id** field.

## Mappings to the CardAccount DMO Object
The FinancialAccount DLO is mapped to the [CardAccount DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-cardaccountdmo-dmo.md).


![Mapping diagram for FinancialAccount DLO to CardAccount DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FinancialAccount_to_CardAccountDmo_def_v3.svg '{"class": "image-lg"}')
* The FinancialAccount DLO field **DataSource** maps to the CardAccount DMO Object **DataSourceId** field.
* The FinancialAccount DLO field **DataSourceObject** maps to the CardAccount DMO Object **DataSourceObjectId** field.
* The FinancialAccount DLO field **Id** maps to the CardAccount DMO Object **FinancialAccountId** field.
* The FinancialAccount DLO field **Id** maps to the CardAccount DMO Object **Id** field.

## Mappings to the DepositAccount DMO Object
The FinancialAccount DLO is mapped to the [DepositAccount DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/std_dmos/c360dm-si-depositaccountdmo-dmo.md).


![Mapping diagram for FinancialAccount DLO to DepositAccount DMO](https://developer.salesforce.com/media/data-cloud-dmo-mapping/standard_mappings/FinancialAccount_to_DepositAccountDmo_def_v3.svg '{"class": "image-lg"}')
* The FinancialAccount DLO field **DataSource** maps to the DepositAccount DMO Object **DataSourceId** field.
* The FinancialAccount DLO field **DataSourceObject** maps to the DepositAccount DMO Object **DataSourceObjectId** field.
* The FinancialAccount DLO field **Id** maps to the DepositAccount DMO Object **FinancialAccountId** field.
* The FinancialAccount DLO field **Id** maps to the DepositAccount DMO Object **Id** field.
* The FinancialAccount DLO field **IsOverdraftAllowed** maps to the DepositAccount DMO Object **IsOverDraftAllowed** field.
