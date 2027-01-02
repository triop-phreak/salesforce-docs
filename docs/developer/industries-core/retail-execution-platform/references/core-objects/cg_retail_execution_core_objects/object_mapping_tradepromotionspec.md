---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15bb06b6f75980f1d9c60c8815b0f060fd76e7a5f6fa4847e45b859baa4cc4f7
title: TradePromotionSpec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/object_mapping_tradepromotionspec.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/object_mapping_tradepromotionspec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e150d3ff3bb68183f0b4ad69f9e37988afa22fe080a1cee06ede8e77cc2a768c
products:
  - Consumer Goods
---

# TradePromotionSpec



|Managed Package Object|Managed Package Field|Field Name|Field Developer Name|
|---|---|---|---|
| |`Name`|Name|`Name`|
| |`PT.Active_Policy__c`|Active By Default|`IsActiveByDefault`|
| |`PT.Active__c`|Active|`IsActive`|
| |`PT.Anchor_Type__c`|Scope|`Scope`|
| |`PT.Auto_Close_Offset_Months__c`|Auto Close Offset Months|`AutoCloseOffsetMonths`|
| |`PT.Auto_Close_On_Filter_Apply__c`|Close Product Filter On Apply|`ShouldProdFltrClseOnApply`|
| |`PT.KPI_Set__c`|Planning Measure Group|`PlanningMeasureGroup`|
| |`PT.Available_Product_Level__c`|Available Product Level|`AvailableProductLevel`|
| |`PT.Available_Time_Level__c`|Available Time Level|`AvailableTimeLevel`|
| |`PT.BOM_Handler__c`|Product Bundle Mode|`ProductBundleMode`|
| |`PT.Calculation_Mode__c`|Calculation Mode|`CalculationMode`|
| |`PT.Calculation_Sort__c`|Calculation Order|`CalculationOrder`|
| |`PT.Consider_Listing__c`|Include Assortments|`ShouldIncludeAssortments`|
| |`PT.Consider_Product_KAM_Status__c`|Consider Planning Status|`ShouldConsiderPlanStatus`|
| |`PT.Description__c`|Description|`Description`|
| |`PT.Displayed_Product_Level__c`|Display Product Level|`DisplayProductLevel`|
| |`PT.Display_Fund_Card__c`|Show Tactic Budgets|`ShouldShowTacticBudgets`|
| |`PT.Display_KPI_Validations_Only_On_Save__c`|Validate Measures Only On Save|`ShouldVldMeasOnlyOnSave`|
| |`PT.Display_SPC__c`|Show Spend Planning|`ShouldShowSpendPlanning`|
| |`PT.Display_VPC__c`|Show Volume Planning|`ShouldShowVolumePlanning`|
| |`PT.Enable_Condition_Creation__c`|Enable Condition Creation|`IsConditionCreationEnabled`|
| |`PT.Is_Accruals_Enabled__c`|Enable Accruals|`IsAccrualsEnabled`|
| |`PT.Is_Copyable__c`|Enable Copy|`CanCopy`|
| |`PT.Is_Derivable__c`|Enable Derive|`CanDerive`|
| |`PT.Is_Pushable__c`|Enable Push|`CanPush`|
| |`PT.Is_Promotion_Closure_Enabled__c`|Promotion Closure Enabled|`IsPromotionClosureEnabled`|
| |`PT.Mass_Copy_Start_Date__c`|Mass Copy Date Rule|`MassCopyDateRule`|
| |`PT.Product_Definition_Policy__c`|Product Definition Policy|`ProductDefinitionPolicy`|
| |`PT.Promotion_Type__c`|Trade Promotion Type|`TradePromotionType`|
| |`PT.Sales_Org__c`|Internal Organization Unit|`InternalOrganizationUnit`|
| |`PT.Should_Generate_Accruals__c`|Generate Accruals|`ShouldGenerateAccruals`|
| |`PT.Sort__c`|Display Order|`DisplayOrder`|
| |`PT.Sub_Accounts_Enabled__c`|Enable Sub Accounts|`AreSubAccountsEnabled`|
| |`PT.Synchronize_Promotion_Timeframes__c`|Synchronize Promotion Dates|`ShouldSynchronizePromDates`|
| |`PT.TFD_Commit_Date_Offset__c`|Commit Date Offset|`CommitDateOffset`|
| |`PT.TFD_Delivery_Date_From_Offset__c`|Shipment Start Date Offset|`ShipmentStartDateOffset`|
| |`PT.TFD_Delivery_Date_Thru_Offset__c`|Shipment End Date Offset|`ShipmentEndDateOffset`|
| |`PT.Timeframe_Determination_Policy__c`|Timeframe Determination Policy|`TimeframeDeterminationPolicy`|
| |`SO.Automatic_Promotion_Push__c`|Automatic Promotion Push Enabled|`IsAutoPromPushEnabled`|
| |`SO.Enable_Auto_Tactic_Fund_Assignment__c`|Automatic Tactic Budget Allocation Enabled|`IsAutoTacticBdgtAllocEnab`|
| |`SO.Promotion_Aggregation_Level__c`|Promotion Aggregation Level|`PromotionAggregationLevel`|
| |`PT.Push_Process_Flow__c`|Push Process Flow|`PushProcessFlow`|
| |`PT.Trade_Calendar_Relevant__c`|Show in Trade Calendar|`ShowInTradeCalendar`|
| |`PT.Display_In_Visit__c`|Display Promotion In Visit|`ShouldDisplayPromInVisit`|
| |`PT.Is_Transfer_Relevant__c`| | |
| |`PT.Transfer_Follow_Up_Time__c`| | |
| |`PT.Transfer_Lead_Time__c`| | |
| |`PT.Transfer_Relevant_Phases__c`| | |
| |`PT.Transfer_Sales_Org__c`| | |
| |`PT.Ignore_Time_When_Deleting_The_Promotion__c`| | |
| |`PT.Target_Promotion_Template__c`| | |
| |`PT.Consider_Promotion_Rewards__c`| | |
| |`PT.Enable_Scenario_Planning__c`| | |
| |`PT.TPO_Enable_Uplift_Prediction__c`| | |
| |`PT.UI_Type__c`| | |
| |`PT.Selectable_Promotion__c`|Selectable Promotion|`SelectablePromotion`|
| |`PT.Special_Order_Relevant__c`|Special Order Relevant|`IsSpecialOrderRelevant`|
| |`PT.Mobility_Color__c`|Mobility Color|`MobilityColor`|
| |`PT.Additional_Custom_Main_KPI_Subsets__c`|Custom Measure Groups|`CustomMeasureGroups`|
| |`PT.Promo_Phases_Cleaning__c`|Promotion Cleanup Phases|`PromotionCleanupPhases`|
| |`PT.Phases_Eligible_For_Accruals__c`|Phases Eligible For Accruals|`PhasesEligibleForAccruals`|
| |`PT.Trade_Calendar_Color__c`|Trade Calendar Color|`TradeCalendarColor`|
| |`Deprecated`| | |

**Deprecated Fields**

|Managed Package Object|Managed Package Field|
|---|---|
| |`PT.Used_Reference_Date__c`|
| |`PT.Adjustment_KPI_1_Description__c`|
| |`PT.Adjustment_KPI_1_Name__c`|
| |`PT.Adjustment_KPI_1__c`|
| |`PT.Adjustment_KPI_2_Description__c`|
| |`PT.Adjustment_KPI_2_Name__c`|
| |`PT.Adjustment_KPI_2__c`|
| |`PT.Adjustment_KPI_3_Description__c`|
| |`PT.Adjustment_KPI_3_Name__c`|
| |`PT.Adjustment_KPI_3__c`|
| |`PT.Consider_Account_Product_List__c`|
| |`PT.Description_Language_1__c`|
| |`PT.Description_Language_2__c`|
| |`PT.Description_Language_3__c`|
| |`PT.Description_Language_4__c`|
| |`PT.Number_Of_Copy_Usage_Hierarchies__c`|
| |`PT.Number_Of_Derive_Usage_Hierarchies__c`|
| |`PT.Number_Of_Push_Usage_Hierarchies__c`|
| |`PT.Product_Definition_Level__c`|
| |`PT.Creation_Platform__c`|
| |`PT.UI_Contract__c`|
| |`PT.Use_UI_Contract__c`|
