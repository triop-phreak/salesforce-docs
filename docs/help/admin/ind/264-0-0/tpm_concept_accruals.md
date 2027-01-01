---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b0dad9ba7ba676081f488e618a158541c442a14b4939478ca7d1a4b11bf3c65
title: Accrual Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_accruals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_accruals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79209408658cf308a1ef02b91b5045319462b724980edb2ab7dc2519d2f248aa
description: The accrual engine calculates the debt you owe for rebate, loyalty, and promotion or claim programs using configurable rules and tiered rate structures. It runs on Data Cloud and consumes Data Cloud credits.
products:
  - Consumer Goods
release: "264"
---
# Accrual Engine

The accrual engine calculates the debt you owe for rebate, loyalty, and promotion or claim programs using configurable rules and tiered rate structures. It runs on Data Cloud and consumes Data Cloud credits.

The engine is available on Data Cloud, so you enable Data Cloud for the org.

The engine consumes your Data Cloud credits.

## Process Overview

The engine calculates accruals based on configurable rules, input data, and tiered rate structures.

Here’s the high-level process flow how the engine processes data and generates outputs.

![Liability Accrual process overview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/process_overview_la.png)

Here are the steps performed by the accruals engine.

- Configuration loading: Loads metadata tables that include rule types, input types, output types, and anchor configurations.
- Input ingestion: Processes accrualrule\_ingest and accrualinput\_ingest records.
- Rule-input matching: Matches rules to inputs based on anchor configurations.
- Tier calculation: Determines applicable tier rates for tiered rules.
- Output generation: Calculates accrual values, and exports final outputs to the accrualoutput table.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important If you’re using the accrual engine without Trade Promotion Management (TPM), provide relevant input data-data ingestion and rule configuration.

## Configuration Layer

Data lake objects (DLOs) of this layer define how the engine processes data.

- Accrualrulemeta\_\_dll: Includes rule types and their processing mechanics. These are the most important field for the DLO.
    - RuleType: The applicable rule type. The possible values are Dynamic, LumpSum\_EffectiveDate, and LumpSum\_Equal.
    - TierType: The applicable tier type. The possible values are None, Stepped, Retroactive, Growth\_Stepped, and Growth\_Retroactive.
    - accrualinputanchor: The anchor configuration for input filtering.
    - accrualclaimanchor: The anchor configuration for claim matching.
    - accrualinputmeta: The input type.
    - accrualoutputmeta: The output type.
- Accrualinputanchor\_\_dll: Controls dimensional filtering for rule-input matching. Fields used for filtering are Account, Product, Anchor1, Anchor2, Anchor3, TimeRange. If you set a field’s value to true, the engine considers the field's input value during calculation. If you set a field’s value to false, the engine ignores the field during calculation.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_tip.png)
    
    Tip Account and Product fields are the TPM-specific anchors. If you’re using the accruals engine without TPM, depending on your business case, you can use the one or all the Anchor fields.
- Accrualclaimanchor\_\_dll: Controls dimensional filtering for claim-accrual reconciliation. This DLO is similar to accrualinputanchor but applies to claims during closure. The DLO defines how claims are aggregated and matched to accruals. In TPM, use the Source1 and Source2 fields for the Promotions and Claims objects.

## Input Data Provisioning

DLOs of this layer define accrual rules and inputs. You can also provide input for tiers and claims.

- Accrualrule\_ingest\_\_dll: Includes the external rule definitions that you feed to the engine. These are ‌important fields for the DLO.
    - reference\_date: The date that's considers for processing.
    - Status: Committed (active) or Closed (reconciliation).
    - Account, Product, Anchor1-3: Filter values for inputs.
    - Source1, Source2: Values for claim matching during closure.
    - DateFrom, DateThru: Rule validity period.
    - Value: Base rate (Dynamic) or fixed amount (LumpSum).
    - BaselineDateFrom, DateThru: Used for growth programs.
    - TierDateFrom, TierDateThru: Overrides tier calculation period.
- Accrualinput\_ingest\_\_dll: Defines the external input data and contains daily values. The engine splits each input internally to one record per day (accrualinput\_\_dll). These are the important fields for this DLO.
    - Day1-Day31: Input values for each day of the month.
    - DateFrom, DateThru: Month boundaries.
    - Account, Product, Anchor1-3: Dimensional values for filtering inputs.
    - Code: References accrualinputmeta.
- Accrualtier\_ingest\_\_dll: For tiered rules, determines the tier used for calculation. These are the important fields for this DLO.
    - FromValue: Cumulative starting threshold for the tier.
    - ToValue: Cumulative ending threshold for the tier.
    - Value: Rate or amount for the tier.
    - accrualrule: Reference to parent rule.
- Accrualclaim\_ingest\_\_dll: Determines the paid amounts for reconciliation. These are the important fields for this DLO.
    - Account, Product, Source1, Source2, Anchor1, Anchor2, Anchor3: Dimensional values.
    - Value: Paid amount.
    - EffectiveDate: The date when payment is made.

## Output

The DLO of this layer generates the output of the accrual calculation based on the input.

- Accrualoutput\_\_dll: Final accrual records. These are the important fields for this DLO.
    - ID: Unique identifier for an output.
    - accrualrule: Reference to the generating rule.
    - accrualinput: Reference to the generating input. Format: input\_id/YYYY/M/D.
    - accrualtier: For tiered rules, references the tier used.
    - EffectiveDate: The date this accrual is effective (the day of the input).
    - InputDate: Same as EffectiveDate for original accruals and reference\_date for adjustments.
    - Value: Calculated accrual amount.
    - Reason: Determines why a record is created. Possible values: Accrual, ChangedInput, and AutoAdjustment.
    - Status: Current rule status. Possible values: Committed or Closed.
    - Active: Determines whether this record is current (true) or superseded (false).
    - Code: Output code from accrualoutputmeta.
    - FinancialPeriod, FinancialYear: References to period tables.

- **[Accrual Engine Data Model](https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_datamodel.htm&release=264.0.0&type=5)**  
    The Liability Accrual data model contains three layers: Configuration Layer, Input Layer, and Output.
- **[Accrual Engine Calculation Logics](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_accruals_calculation_logic.htm&release=264.0.0&type=5)**  
    The accrual calculation logic is independent from the business case.
- **[Anchor-Based Filtering](https://help.salesforce.com/s/articleView?id=ind.tpm_anchor_based_filtering.htm&release=264.0.0&type=5)**  
    The accrual engine uses field values in the referenced anchor, such as Account, Product, and Anchor1-3, to filter which inputs are used to calculate accrual rules.
- **[Rule Closure and Reconciliation](https://help.salesforce.com/s/articleView?id=ind.tpm_rule_closure.htm&release=264.0.0&type=5)**  
    After the engine processes a rule, the status of the rule changes Committed to Closed.
- **[Set Up Accrual Engine](https://help.salesforce.com/s/articleView?id=ind.tpm_setup_accrual_engine.htm&release=264.0.0&type=5)**  
    Set up your org and enable accrual engine. If you’re not using the engine with the Trade Promotion Management (TPM) solution, customize the scheduling because you can’t use the TPM Accruals Data Kit.
- **[Trade Promotion Management Accrual Engine](https://help.salesforce.com/s/articleView?id=ind.tpm_la.htm&release=264.0.0&type=5)**  
    Accrue and settle trade promotion liabilities as they're incurred, rather than when claims arrive, so expenses match the revenue and volume they generate in the same period.
- **[Deployed Accrual Data Components](https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_data_component_deploy.htm&release=264.0.0&type=5)**  
    Use this reference to verify that your data streams, data lake objects, and data transformations are deployed successfully.