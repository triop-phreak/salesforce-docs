---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5f6dd1d0437818ff031b74029f82b67528a9da60c64c3b659eb897873ece7d1
title: Understanding How KPI Values are Calculated
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_trade_promotion_management_calculation_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_trade_promotion_management_calculation_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 386216019b8357464aa3e07c29d453a1182ac1fda350e558701f08e3d0daf299
description: Consumer Goods Cloud Trade Promotion Management (TPM) uses key performance indicators (KPIs) to measure performance at the promotion and account plan level.
products:
  - Consumer Goods
release: "264"
---
# Understanding How KPI Values are Calculated

Consumer Goods Cloud Trade Promotion Management (TPM) uses key performance indicators (KPIs) to measure performance at the promotion and account plan level.

KPIs that evaluate promotions are calculated and shown in the Promotion Summary Sheet grid. In addition, you can evaluate a promotion using the KPIs displayed in the Volume Planning, Spend Planning, and Scenario Planning cards.

The KPIs used at the account plan level are calculated and shown in the Account Plan grid. In addition, promotions are calculated either asynchronously or using a batch process. An account plan is calculated only with a batch process.

- **[Understanding How KPI Values are Calculated for Promotions, Account Plan, and Customer Business Plan](https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_kpi_value_aggregation.htm&release=264.0.0&type=5)**  
    The aggregation settings in your KPI definitions control how Key Performance Indicators (KPIs) are distributed and aggregated in your promotions, account plan, and customer business plan.
- **[Understanding How Helper Functions Calculate KPIs](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_calculate_fixedcosts_example.htm&release=264.0.0&type=5)**  
    This example explains how the helper function calculates KPIs.
- **[Understanding How KPI Values are Calculated from Sub Accounts](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_include_aggregate_data_from_sub_accounts_for_read_kpis.htm&release=264.0.0&type=5)**  
    Read measures, such as volume and cost, can be aggregated from lower levels and used in the P&L as one aggregated KPI. Understand how the system reads and calculates the data for the included sub accounts and shows the aggregated data at the KPI level.
- **[Understanding How KPI Values are Calculated for a Promotion or Tactic](https://help.salesforce.com/s/articleView?id=ind.concept_reading_actual_kpi_values.htm&release=264.0.0&type=5)**  
    The system reads a promotion or tactic's actual KPI values from source tables and shifts data outside the KPI's time frame into the first or last week for accurate totals.
- **[Understanding How KPIs are Calculated when Tactic Costs are Updated Manually](https://help.salesforce.com/s/articleView?id=ind.concept_handling_lumpsum_tactic_cost.htm&release=264.0.0&type=5)**  
    For lump sum tactic costs, selecting Fixed Totals on a KPI keeps its total value fixed to your manual input, at every planning hierarchy level, instead of letting the nightly batch update it.
- **[Understanding How KPI Values are Stored when BOM Component is Interfaced from Processing Services](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_interfacing_bom_component_specific_actual_data.htm&release=264.0.0&type=5)**  
    When a product is also a BOM component, Processing Services uses external and internal IDs to determine whether interfaced actual data belongs to the standard product or the BOM component.
- **[Understanding How BOM Scope is Considered For Calculating KPI Values](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_considering_bom_scope_during_calculations.htm&release=264.0.0&type=5)**  
    BOM scope is considered to determine the levels at which KPI values are calculated during promotion calculations.
- **[Understanding How Daily KPI Values are Calculated](https://help.salesforce.com/s/articleView?id=ind.concept_daily_accurate_calculation.htm&release=264.0.0&type=5)**  
    Daily accurate values are used in promotion and account plan calculations.
- **[Understanding How KPIs are Calculated Based on Custom Calendars](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_read_values_for_custom_calendars.htm&release=264.0.0&type=5)**  
    Understand how the system reads and shows values for a custom calendar.
- **[Understanding How Prior Year Values are Determined](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_determination_of_prior_year_values.htm&release=264.0.0&type=5)**  
    Determine prior year values with Read KPI.
- **[Understanding How KPI Values are Calculated When Other KPIs are Referenced](https://help.salesforce.com/s/articleView?id=ind.concept_formula_general_structure.htm&release=264.0.0&type=5)**  
    Understand how KPI is calculated.
- **[Understanding How KPI Timeframe is Determined](https://help.salesforce.com/s/articleView?id=ind.concept_determine_kpi_timeframe.htm&release=264.0.0&type=5)**  
    The time frame of a KPI is determined based on the object scope and time scope of the KPI.
- **[Understanding How Edited KPI Values are Distributed](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_distribution_of_edited_kpi_values.htm&release=264.0.0&type=5)**  
    A KPI’s Distribution Order, Distribution Type (Time Hierarchy), and Distribution Type (Planning Hierarchy) fields determine how an editable or editable calculated KPI value is distributed in the Promotion Summary Sheet.
- **[Understanding How KPIs are Distributed Based on Lump Sum Conditions](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_distribution_of_edited_lump_sum_values.htm&release=264.0.0&type=5)**  
    A lump sum condition defines a fixed tactic cost to be distributed for a defined time range.
- **[Understanding How KPI Values are Calculated When Border Correction is Enabled](https://help.salesforce.com/s/articleView?id=ind.concept_promotion_border_correction.htm&release=264.0.0&type=5)**  
    When border correction is enabled, the system calculates a correction factor for KPI values whose time scope starts or ends in the account plan's first or last period, ensuring accurate aggregation.
- **[Understanding How KPI Values are Calculated when Rounding Precision is Defined](https://help.salesforce.com/s/articleView?id=ind.concept_rounding_precision.htm&release=264.0.0&type=5)**  
    Rounding precision keeps KPI values consistent across account plans, claims, and promotions, ensuring rounded period and subperiod values always add up to the correct total, even with carry or an uneven split.
- **[Understand How KPI Values are Calculated when Rounding within Period is Enabled](https://help.salesforce.com/s/articleView?id=ind.concept_manual_input_precise_rounding.htm&release=264.0.0&type=5)**  
    With Rounding within Period, ensure that a period’s manually entered KPI value doesn’t change when you manually adjust the KPI value for another period. You can use this option for value types Volume, Money, and None.
- **[Understanding How KPIs are Calculated based on Week Day Share Profile](https://help.salesforce.com/s/articleView?id=ind.concept_distribution_volume_data_week_day_share_profile.htm&release=264.0.0&type=5)**  
    A week day share profile splits a KPI value across the days in a calculation period, using a distribution pattern linked to a customer, category, or sales org.
- **[Understanding How KPI Values are Determined Using KPI Maps](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_determine_kpi_total_values_from_consumer_goods_cloud_processing_services.htm&release=264.0.0&type=5)**  
    Understand how the system reads promotion, tactic, and tactic fund KPI field values from Consumer Goods Cloud Processing Services by using KPI maps. KPI maps link objects in Salesforce with KPIs stored in Processing Services.
- **[Control KPI Distribution with Custom Settings](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_kpi_custom_settings.htm&release=264.0.0&type=5)**  
    Use the Fix\_EditableCalculatedDistribution and Fix\_DistributionMetricZeroNullBehavior custom settings to control how the system distributes totals for editable and editable calculated KPIs across time periods.