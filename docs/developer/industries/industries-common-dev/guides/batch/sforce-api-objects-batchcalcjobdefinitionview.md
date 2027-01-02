---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b4aa427fbc89bcb089479f1277084fb5d5638293d701c4a89a59b8362cd6532b
title: BatchCalcJobDefinitionView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/batch/sforce-api-objects-batchcalcjobdefinitionview.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-batchcalcjobdefinitionview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6f3aa4e69ccd817e8b715382bb184a6fd652500c64ac3d282df72a92ee6e8f2
products:
  - Industry Solutions
---

# BatchCalcJobDefinitionView

Represents the details of a Data Processing Engine definition. The definition can also be a file-based definition that is available in your Salesforce org. This object is available in API version 51.0 and later.

**note:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules

To know the permissions needed to access this view, See [User Permissions for Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm).

## Fields

### CurrencyConversion

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Specifies whether currency values must be converted when the definition is run.
- **Possible values**:

  - `Enabled`
  - `Disabled`
  - `None`

### DataSpaceApiName

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Stores the data space API name from Data Cloud.

### DefinitionRunMode

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The execution mode of the Data Processing Engine definition.
- **Default value**: `Batch`
- **Possible values**:

  - `Batch`
  - `OnDemand`—On Demand

### Description

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The description of a Data Processing Engine definition.

### DurableId

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The unique identifier for the field. Always retrieve this value before using it, as the value isn’t guaranteed to stay the same from one release to the next. Simplify queries by using this field instead of making multiple queries.

### ExecutionPlatformObjectType

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Specifies the execution platform object type used to read, transform, and write back processes during the execution of a Data Processing Engine definition. This field is available in API version 65.0 and later.
- **Possible values**:

  - `CalculatedInsightsObject`—Calculated Insights Object
  - `DataLakeObject`—Data Lake Object
  - `DataModelObject`—Data Model Object
  - `None`

### ExecutionPlatformType

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Specifies the platform that's used to run the Data Processing Engine definition.
- **Default value**: `CRMA`
- **Possible values**:

  - `CDP`—Data 360
  - `CORE`—Core
  - `CRMA`—CRM Analytics

### InstalledPackageName

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The name of the package used to add the definition to the org.

### IsActive

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the definition is active.
- **Default value**: `false`

### IsTemplate

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the definition is a template. You can make a copy of a template definition and update it based on your requirements.
- **Default value**: `false`

### LastModifiedBy

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The unique identifier of the user who modified the definition last.

### ManageableState

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Indicates the manageable state of the definition if it’s contained in a package.
- **Possible values**:

  - `beta`—Managed-Beta
  - `deleted`—Managed-Proposed-Deleted
  - `deprecated`—Managed-Proposed-Deprecated
  - `deprecatedEditable`—SecondGen-Installed-Deprecated
  - `installed`—Managed-Installed
  - `installedEditable`—SecondGen-Installed-Editable
  - `released`—Managed-Released
  - `unmanaged`—Unmanaged

### MasterLabel

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The label of the Data Processing Engine definition.

### Name

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The name of the Data Processing Engine definition.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the namespacePrefix\_\_componentName notation. The namespace prefix can have one of the following values:

  - In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There’s an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
  - In organizations that aren’t Developer Edition organizations, NamespacePrefix is only set for objects that are part of an installed managed package. There’s no namespace prefix for all other objects.

### ProcessType

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The process type of the definition.

  When Data Processing Engine is enabled for a Salesforce org, the default value is 'Standard’. Other process types may be available to you depending on your industry solution and permission sets.

- **Possible values**:

  - `AccountingPeriodClosure`—Legal Entity Accounting Period Closure—Available in API version 62.0 and later.
  - `AccrualsAndPayoutEngine`—Accruals And Payout Engine
  - `ActionableList`—Actionable List
  - `AdvancedAccountForecast`—Advanced Account Forecast
  - `AutomotiveFoundation`—Automotive Foundation
  - `BenefitManagement`—Benefit Management—Available in API version 61.0 and later.
  - `BillingSchedulesforInvoiceGeneration`—Billing Schedules for Invoice Generation—Available in API version 62.0 and later.
  - `CDPEnrichment`—Enrichment Field Copy
  - `ChannelInventoryManagement`—Channel Partner Inventory Tracking—Available in API version 63.0 and later.
  - `CollectionsAndRecovery`—Collections and Recovery
  - `ContextService`—Context Service—Available in API version 67.0 and later.
  - `CriteriaBsdSearchAndFilter - Criteria-Based Search And Filter`
  - `DataProcessingEngine - Standard`
  - `DecisionMatrixDataUpload`—Decision Matrix Data Upload—This value is available only if you have Business Rules Engine enabled.
  - `Decisiontable`—Decision table activation—Available in API version 62.0 and later.
  - `Education`—Education Cloud Data Processing
  - `EmployeeService`—Employee Service—Available in API version 63.0 and later.
  - `EnergyUtilitiesSales`—Energy Utilities Sales
  - `FinancialSummaryRollup`—Financial Summary Rollup—Available in API version 63.0 and later.
  - `FlexibleHierarchy`—Flexible Hierarchy
  - `ForeignExchangeGainLossCalculations`—Foreign Exchange Gain or Loss Calculations
  - `Fundraising`
  - `FundraisingRollups`—Non-Profit Cloud - Fundraising Rollups—Available in API version 63.0 and later.
  - `GeneralLedgerAccountBalancesSummary`—General Ledger Account Balances Summary
  - `GeneralLedgerAccountPeriodRollingSummary`—General Ledger Account Rolling Balance Summary
  - `HRServiceWorkComMigration`—HR Service: Work.com Migration
  - `InventoryBatchSearch`—Inventory Batch Search
  - `InventorySearch`—Inventory Search
  - `InvoiceGeneration`—Invoice Generation—Available in API version 62.0 and later.
  - `LegalEntityAccountingPeriodClosureAdvanced`—Legal Entity Accounting Period Closure (Advanced)—Available in API version 63.0 and later.
  - `LifeSciencesCommercialTerritoryAlignment`—Life Sciences Commercial Territory Alignment—Available in API version 63.0 and later.
  - `LifeSciencesCustomerEngagement`—Life Sciences Customer Engagement
  - `Loyalty`
  - `LoyaltyPartnerManagement`—Loyalty: Partner Management
  - `LoyaltyPointsAggregation`—Loyalty: Points Aggregation
  - `MediaAdSales`—Media: Ad Sales
  - `MktPlnOpsGoalRollup`—Marketing Plan Ops Goal Rollup
  - `NetZero`—Net Zero
  - `PatientServicesProgram`—Patient Services Program
  - `PennyPerfectPricing`—Advanced Pricing
  - `PlanningAndForecasting`—Planning and Forecasting
  - `PnmRosterFileUpload`—Available in API version 62.0 and later.
  - `PriceProtection`—Price Protection—Available in API version 62.0 and later.
  - `ProductCatalogManagement`—Product Catalog Management—Available in API version 63.0 and later.
  - `ProgramBasedBusiness`—Program Based Business
  - `ProgramManagementRollups`—Program Management Rollups
  - `PublicSector`—Public Sector
  - `Rebates`
  - `RebateAndAccrualManagementAdvanced`—Rebate and Accrual Management Advanced
  - `RecordAggregation`—Record Aggregation
  - `RevenueTransactionManagement`—Revenue Cloud: Transaction Management—Available in API version 63.0 and later.
  - `ProviderSearch`—This value is reserved for internal use.
  - `Recruitment`—Available in API version 62.0 and later.
  - `SalesAgreement`—Sales Agreement—Available in API version 63.0 and later.
  - `SoftwareLicenseIngestion`—Software Asset Management
  - `StockRotation`—Stock Rotation
  - `TestAtomicWritebackScale`—Test Atomic Writeback Scale
  - `TestProcessType`—Test Process Type
  - `UsageManagement`—Usage Management—Available in API version 62.0 and later.

### TargetCurrencyIsoCode

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Specifies the ISO code of the target currency used to convert currency values when the definition is run.
- **Possible values**:

  - `AED`—AED - UAE Dirham
  - `AFN`—AFN - Afghanistan Afghani (New)
  - `ALL`—ALL - Albanian Lek
  - `AMD`—AMD - Armenian Dram
  - `ANG`—ANG - Neth Antilles Guilder
  - `AOA`—AOA - Angola Kwanza
  - `ARS`—ARS - Argentine Peso
  - `AUD`—AUD - Australian Dollar
  - `AWG`—AWG - Aruba Florin
  - `AZN`—AZN - Azerbaijan Manat
  - `BAM`—BAM - Convertible Marks
  - `BBD`—BBD - Barbados Dollar
  - `BDT`—BDT - Bangladesh Taka
  - `BGN`—BGN - Bulgarian Lev
  - `BHD`—BHD - Bahraini Dinar
  - `BIF`—BIF - Burundi Franc
  - `BMD`—BMD - Bermuda Dollar
  - `BND`—BND - Brunei Dollar
  - `BOB`—BOB - Bolivian Boliviano
  - `BOV`—BOV - Bolivia Mvdol
  - `BRL`—BRL - Brazilian Real
  - `BSD`—BSD - Bahamian Dollar
  - `BTN`—BTN - Bhutan Ngultrum
  - `BWP`—BWP - Botswana Pula
  - `BYN`—BYN - Belarusian Ruble
  - `BYR`—BYR - Belarusian Ruble
  - `BZD`—BZD - Belize Dollar
  - `CAD`—CAD - Canadian Dollar
  - `CDF`—CDF - Franc Congolais
  - `CHF`—CHF - Swiss Franc
  - `CLF`—CLF - Unidades de fomento
  - `CLP`—CLP - Chilean Peso
  - `CNH`—CNH - Chinese Yuan (Offshore)
  - `CNY`—CNY - Chinese Yuan
  - `COP`—COP - Colombian Peso
  - `CRC`—CRC - Costa Rica Colon
  - `CVE`—CVE - Cape Verde Escudo
  - `CZK`—CZK - Czech Koruna
  - `DJF`—DJF - Dijibouti Franc
  - `DKK`—DKK - Danish Krone
  - `DOP`—DOP - Dominican Peso
  - `DZD`—DZD - Algerian Dinar
  - `EEK`—EEK - Estonian Kroon
  - `EGP`—EGP - Egyptian Pound
  - `ERN`—ERN - Eritrea Nakfa
  - `ETB`—ETB - Ethiopian Birr
  - `EUR`—EUR - Euro
  - `FJD`—FJD - Fiji Dollar
  - `FKP`—FKP - Falkland Islands Pound
  - `GBP`—GBP - British Pound
  - `GBT`—GBT - Zimbabwe Gold Back Digital Token
  - `GEL`—GEL - Georgia Lari
  - `GHS`—GHS - Ghanaian Cedi
  - `GIP`—GIP - Gibraltar Pound
  - `GMD`—GMD - Gambian Dalasi
  - `GNF`—GNF - Guinean Franc
  - `GTQ`—GTQ - Guatemala Quetzal
  - `GYD`—GYD - Guyana Dollar
  - `HKD`—HKD - Hong Kong Dollar
  - `HNL`—HNL - Honduras Lempira
  - `HRK`—HRK - Kuna
  - `HTG`—HTG - Haiti Gourde
  - `HUF`—HUF - Hungarian Forint
  - `IDR`—IDR - Indonesian Rupiah
  - `ILS`—ILS - Israeli Shekel
  - `INR`—INR - Indian Rupee
  - `IQD`—IQD - Iraqi Dinar
  - `ISK`—ISK - Iceland Krona
  - `JMD`—JMD - Jamaican Dollar
  - `JOD`—JOD - Jordanian Dinar
  - `JPY`—JPY - Japanese Yen
  - `KES`—KES - Kenyan Shilling
  - `KGS`—KGS - Kyrgyzstan Som
  - `KHR`—KHR - Cambodia Riel
  - `KMF`—KMF - Comorian Franc
  - `KRW`—KRW - Korean Won
  - `KWD`—KWD - Kuwaiti Dinar
  - `KYD`—KYD - Cayman Islands Dollar
  - `KZT`—KZT - Kazakhstan Tenge
  - `LAK`—LAK - Lao Kip
  - `LBP`—LBP - Lebanese Pound
  - `LKR`—LKR - Sri Lanka Rupee
  - `LRD`—LRD - Liberian Dollar
  - `LSL`—LSL - Lesotho Loti
  - `LYD`—LYD - Libyan Dinar
  - `MAD`—MAD - Moroccan Dirham
  - `MDL`—MDL - Moldovan Leu
  - `MGA`—MGA - Malagasy Ariary
  - `MKD`—MKD - Macedonian Denar
  - `MMK`—MMK - Myanmar Kyat
  - `MNT`—MNT - Mongolian Tugrik
  - `MOP`—MOP - Macau Pataca
  - `MRO`—MRO - Mauritanian Ougulya
  - `MRU`—MRU - Mauritanian Ougulya
  - `MUR`—MUR - Mauritius Rupee
  - `MVR`—MVR - Maldives Rufiyaa
  - `MWK`—MWK - Malawi Kwacha
  - `MXN`—MXN - Mexican Peso
  - `MXV`—MXV - Mexican Unidad de Inversion (UDI)
  - `MYR`—MYR - Malaysian Ringgit
  - `MZN`—MZN - Mozambique New Metical
  - `NAD`—NAD - Namibian Dollar
  - `NGN`—NGN - Nigerian Naira
  - `NIO`—NIO - Nicaragua Cordoba
  - `NOK`—NOK - Norwegian Krone
  - `NPR`—NPR - Nepalese Rupee
  - `NZD`—NZD - New Zealand Dollar
  - `OMR`—OMR - Omani Rial
  - `PAB`—PAB - Panama Balboa
  - `PEN`—PEN - Peruvian Sol
  - `PGK`—PGK - Papua New Guinea Kina
  - `PHP`—PHP - Philippine Peso
  - `PKR`—PKR - Pakistani Rupee
  - `PLN`—PLN - Polish Zloty
  - `PYG`—PYG - Paraguayan Guarani
  - `QAR`—QAR - Qatar Rial
  - `RON`—RON - Romanian Leu
  - `RSD`—RSD - Serbian Dinar
  - `RUB`—RUB - Russian Rouble
  - `RWF`—RWF - Rwanda Franc
  - `SAR`—SAR - Saudi Arabian Riyal
  - `SBD`—SBD - Solomon Islands Dollar
  - `SCR`—SCR - Seychelles Rupee
  - `SDG`—SDG - Sudanese Pound
  - `SEK`—SEK - Swedish Krona
  - `SGD`—SGD - Singapore Dollar
  - `SHP`—SHP - St Helena Pound
  - `SLE`—SLE - Sierra Leone Leone
  - `SLL`—SLL - Sierra Leone Leone
  - `SOS`—SOS - Somali Shilling
  - `SRD`—SRD - Surinam Dollar
  - `SSP`—SSP - South Sudan Pound
  - `STD`—STD - São Tomé and Príncipe Dobra
  - `STN`—STN - São Tomé and Príncipe Dobra
  - `SZL`—SZL - Eswatini Lilangeni
  - `THB`—THB - Thai Baht
  - `TJS`—TJS - Tajik Somoni
  - `TMT`—TMT - Turkmenistan New Manat
  - `TND`—TND - Tunisian Dinar
  - `TOP`—TOP - Tonga Pa'anga
  - `TRY`—TRY - Turkish Lira (New)
  - `TTD`—TTD - Trinidad&Tobago Dollar
  - `TWD`—TWD - Taiwan Dollar
  - `TZS`—TZS - Tanzanian Shilling
  - `UAH`—UAH - Ukraine Hryvnia
  - `UGX`—UGX - Ugandan Shilling
  - `USD`—USD - U.S. Dollar
  - `UYU`—UYU - Uruguayan Peso
  - `UZS`—UZS - Uzbekistan Sum
  - `VEF`—VEF - Venezuelan Bolivar Fuerte
  - `VES`—VES - Venezuelan Bolívar Soberano
  - `VND`—VND - Vietnam Dong
  - `VUV`—VUV - Vanuatu Vatu
  - `WST`—WST - Samoa Tala
  - `XAF`—XAF - CFA Franc (BEAC)
  - `XCD`—XCD - East Caribbean Dollar
  - `XCG`—XCG - Caribbean Guilder
  - `XOF`—XOF - CFA Franc (BCEAO)
  - `XPF`—XPF - Pacific Franc
  - `YER`—YER - Yemen Riyal
  - `ZAR`—ZAR - South African Rand
  - `ZIG`—ZiG - Zimbabwe Gold
  - `ZMW`—ZMW - Zambian Kwacha (New)
  - `ZWG`—ZWG - Zimbabwe Gold
  - `ZWL`—ZWL - Zimbabwe Dollar
