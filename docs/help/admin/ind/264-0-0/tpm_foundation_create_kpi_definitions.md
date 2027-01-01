---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2f6028e61be16e46015a7600200520c6a2a3355588eccf59af347cf4383b283
title: Create KPI Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_foundation_create_kpi_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_create_kpi_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 116453fe4710f863042858eb7ed19832f04f77e2995e34bb8dc011acfd1557d1
description: Create KPI definitions, ensuring that each KPI is tailored to specific business needs and accurately reflects performance metrics.
products:
  - Consumer Goods
release: "264"
---
# Create KPI Definitions

Create KPI definitions, ensuring that each KPI is tailored to specific business needs and accurately reflects performance metrics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55590e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55590e66 ">To create a KPI definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55590e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **KPI Definitions**, and then click **New**.
2. Select a record type.
3. Enter a name and description for the KPI definition.
4. To define the levels that the KPI values are determined for, select a BOM scope.
    
    - Product: To display KPIs for a product and the levels above.
    - Header: To display KPIs for a header and the levels above.
    - Component: To display KPIs for a BOM component and the levels above, including header level, measure level1, and product group level.
    
    The BOM Scope field is shown only when you’re creating editable, calculated, read, editable calculated, and BOM Component Aggregation KPIs. Don’t select a combination that contains both Header and Component.
    
    If your KPI definition type is BOM Component Aggregation, make sure that you select **Product**.
5. To determine the level at which the KPIs values are calculated, select a time granularity.
    - Period: For the system to calculate the KPI by applying the formula to the weekly or monthly values of the referenced KPIs.
    - Subperiod: For the system to calculate the KPI by applying the formula to the subweek or submonth values of the referenced KPIs.
6. To define the purpose of the KPI, select an object scope.
7. To define the relevant period for KPI calculation, select a time scope.
    - Complete: To calculate the KPI for the entire duration.
    - Shipment: To calculate the KPI for the weeks that fall under the promotion or tactic shipment time frame. The option is available only when you select Promotion or Promotion Tactic as the object scope.
    - Instore: To calculate the KPI for the weeks that fall under the promotion or tactic in-store time frame. This option is available only when you select Promotion or Promotion Tactic as the object scope.
    - Order: To calculate the KPI for the weeks that fall under the promotion order time frame. This option is available only when you select Promotion as the object scope.
    - Custom 1 and Custom 2: To calculate the KPI for the weeks custom time frame. This option is available only when you select Promotion or Promotion Tactic as the object scope of the KPI.
8. In the Aggregation Settings section, do these:
    1. To determine how the KPI is aggregated in the promotion P&L view, account plan, Volume Planning Card (VPC), and Spend Planning Card (SPC), select an aggregation rule.
    2. To determine how the KPI value is calculated for the Total column in the promotion P&L view and account plan, select a total calculation rule.
    3. For calculated KPI, select the appropriate Total Calculation Cumulative option to determine whether the KPI values are shown as cumulative values in account plan and promotion P&L.
    4. If View and Edit for Months and Quarters isn’t enabled for the sales organization, for Aggregation Time Rule, select whether the KPI is calculated based on a formula or aggregated.
    5. If View and Edit for Months and Quarters is enabled for the sales organization, for Merge rule, select the method used for merging subperiod values to weekly or monthly values.
9. Select the settings for rounding.
    1. Select the rounding type.
        
        You can see the Rounding within Period option if View and Edit for Months and Quarters is enabled for the sales organization.
    2. Select the rounding order.
        
        If you selected the rounding type as Rounding within Period, then select Sub Period then Period.
    3. Select a rounding precision and the number of decimal places that the user interface shows.
10. In the Storage Options Settings section, do these:
    1. To save the KPI value in the database, select **Writeback**.
    2. If you select Writeback, select the levels at which the records are written back to the database.
        
        Don’t select **Measures** for the KPIs that you intend to add to the account plan KPI sets. If you select Week Splits By Month as the subperiod, then select **Product**. Select **BOM Component** only if the BOM scope includes Component.
    3. Enter a measure code to write back the KPI to the database.
        
        The fourth character of Writeback Code can be # for a KPI with the object scope set to Claim Tactic. The system replaces this character by a C or O (indicating closed or open claims) during claim calculation.
11. To show the KPI in promotion P&L, account plan, or Customer Business Plans (CBP), select **Enabled**.
12. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note You can select only KPI definitions that have Component selected for their BOM Scope. Also make sure that KPI definition has the same object scope and time scope as this KPI definition.
    
    If your KPI definition type is BOM Component Aggregation, enter these details:
    1. **BOM Component KPI Definition:** Look up and select the component KPI definition to aggregate values from.
    2. **Object Scope:** Select a scope.
        
        For the promotion scope, the KPI aggregates BOM component values calculated within the promotion. For the account scope, the KPI reads BOM component writebacks from promotions through the account-level read KPI and aggregates them onto standard products in the customer business plan (CBP).
    3. **BOM Scope:** Select Product.
13. If you’re creating a read KPI, perform these steps:
    1. Select a data source table.
    2. Select a data source monthly table name.
    3. Enter a unique code to identify the KPI in database tables.
    4. Select the aggregation mode.
        
        For push promotions, select **Custom**. For all other promotions, select **Standard**.
    5. To consider the product hierarchy for calculating KPIs in promotion P&L and account plans, select **Consider Product Hierarchy**.
        
        Select this option only for time-dependent KPIs with product reference for which the value type isn’t set to Money or Volume. If you select **Consider Product Hierarchy**, the system considers conditions defined and maintained at any level of the product hierarchy from bottom to top.
    6. To anchor the loaded data to the planning account, select **Consider Sub Accounts**.
        
        When this option is selected, the loaded data is anchored to subaccounts. The system aggregates the data for all the included sub accounts of the anchor customer by using summation and uses this data in promotions. When this option isn’t selected, the loaded data is anchored only to the anchor account (customer). The system reads the data from the defined tables for the anchor customer and uses this data in promotions.
    7. To consider an offset while fetching data from weekly and daily tables in the database, enter a value in Week Offset.
        
        The system fetches data from the database for the timeframe: Week – Week Offset \* 7 days.
    8. To consider an offset while fetching data from the database, enter a value for the Year offset.
        
        The system fetches data from the database for the timeframe: Week - Year Offset. For example, if the Year Offset is 1, then 1.4.2023 is mapped to 1.4.2022. For accurate results, we recommend configuring a maximum offset of two years.
        
        For a KPI, you can use either a week offset or a year offset.
    9. To define the level that the KPI values are read from for a BOM component, select the BOM component source level.
14. If you’re creating a Data Cloud Read KPI, select the record type **Data Cloud Read**, and then perform these steps:
    
    1. Verify that **Table Name** is set to `Data Cloud DLO` and that **Monthly Table Name** is blank.
    2. For **Object Scope**, select promotiontactic.
    3. Enter the measure code of the accrual values to read, for example, ACOM.
    4. Configure the aggregation and hierarchy parameters:
        
        - For **Aggregation Mode**, select Standard.
        - For **Week Offset** and **Year Offset**, enter 0.
        - For **BOM Component Source Level**, select Product.
        - For **Enable Out of Timeframe Aggregation**, select Yes.
        - Don’t select **Consider Product Hierarchy** or **Consider Sub Accounts**, and leave **Condition Search Group** blank.
    5. In the Data Cloud Settings section, for **Data Source Data Lake Object**, select Accrual Output Decorated.
    6. For **Data Source Accrual Type**, select at least one accrual type, for example, Accrual.
    7. Optionally, in **Data Source Filter Expression**, enter a filter as a JSON array of conditions.
        
        Each condition has a field, an operator, and a value, for example: `[{"field":"CompensationModel__c","op":"=","value":"LumpSum"}]`.
        
        For the structure, operators, value formats, more examples, and the messages, see [Filter Expressions for Data Cloud Read KPIs](https://help.salesforce.com/s/articleView?id=ind.tpm_filter_expression_read_kpi.htm&type=5&language=en_US).
    8. To make the values available to customer business plans, claims, and funds, select **Writeback** in the Storage Options Settings section and enter a writeback measure code.
    
    Add the KPI definition only to KPI sets with the usage **Promotion**, and click **Update Configuration** on the KPI set. A KPI set can contain up to 10 Data Cloud Read KPIs. Data Cloud Read KPIs are available only when accruals are enabled for the sales organization.
15. If you’re creating a calculated KPI, specify the formula used for calculating the KPI.
    
    For example: <kpiname\>$<levelinplanhierarchy\>$cellintimehierarchy\>.
16. If you’re creating an editable KPI, do these:
    1. Enter a unique code that’s used when saving the edit history.
    2. To ensure that the total value of the KPI doesn’t change even when new products are added, select **Fixed Totals**.
        
        For compound KPIs, select this option only for the main KPI.
    3. To enable editing only for totals, select **Total**. To edit only periods, select **Week**. To edit both totals and periods, select **All**.
        
        If you select Fixed Totals, then select **Total**. Additionally, if the Fixed Totals option is selected for the main KPI of a compound KPI, then select **Total** as the edit mode of the main and child KPIs.
    4. In Editable Storage Level, select the level that the value entered manually for an editable KPI is stored at.
    5. To edit KPIs for past periods in a promotion P&L, VPC, SPC, or customer business plan, select **Enable Past Weeks**.
17. In the Distribution Setting section, do these:
    1. Select the Distribution Type (Planning Hierarchy) for distributing the edited total or weekly values of the KPI across the tactics, product groups, and products in promotion P&L view, VPC, and SPC.
        
        If you selected the Fixed Totals option for the KPI, then select only **Metric** or **Equal**.
    2. In Distribution (Planning Hierarchy), select the KPI that's used for distributing the edited values of a KPI if the hierarchy distribution type is set to Metric.
    3. Select the Distribution Type (Time Hierarchy) for distributing the edited KPI values across weeks in promotion P&L, VPC, and SPC.
        
        If you selected the Fixed Totals option for the KPI, then select only **Metric** or **Equal**. Additionally, select **WDSP** only if you have enabled View and Edit for Months and Quarters in your sales organization.
    4. In Distribution (Time Hierarchy), select the KPI that's used for distributing the edited values of a KPI if the time distribution type is set to Metric.
    5. Select the distribution order.
    6. Select the Distribution Type (Customer Hierarchy) for distributing the edited KPI values in the parent promotion across customers.
    7. Enter a distribution code to specify the measure code of the KPI that’s used for distributing the edited KPI values of the parent promotion across the customer hierarchy when the Distribution Type (Customer Hierarchy) is set to Metric.
        
        Ensure that the KPI of the Distribution Code specified in this field is writeback-enabled.
18. In the Reporting Setting section, do these:
    1. To indicate that the KPI is relevant for reporting, select **Reporting Relevant**.
    2. To determine how the value is obtained for reporting purposes, select a reporting type.
        
        If you select the reporting type as Read, ensure that you select Writeback for the KPI.
    3. Enter the JavaScript formula for determining the value of the KPI for reporting purposes.
        
        For a reporting KPI set, only Read KPIs that belong to the same KPI set can be used as input in the reporting formula of a KPI.
19. Save your changes.

- **[Guidelines for Writing a Formula](https://help.salesforce.com/s/articleView?id=ind.guidelines_kpi_definition_formula.htm&release=264.0.0&type=5)**  
    A KPI definition’s formula, which is JavaScript, is validated to prevent the use of code that can impact the security and stability of the system.
- **[Guidelines for Rounding Within Period Rounding Type](https://help.salesforce.com/s/articleView?id=ind.tpm_guidelines_rounding_within_period.htm&release=264.0.0&type=5)**  
    Follow these guidelines when using the Rounding Within Period rounding type, which adjusts KPI values within a period so manual inputs in other periods aren't overridden.
- **[Storage of Subperiod Values for Writeback KPIs](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_storing_subperiod_values_for_writeback_kpis_week_splits_by_month.htm&release=264.0.0&type=5)**  
    When Subperiod Writeback is enabled and a KPI's subperiod is set to Week Splits By Month, the system stores writeback KPI values in structures that support weekly split calculations at the product level.
- **[Filter Expressions for Data Cloud Read KPIs](https://help.salesforce.com/s/articleView?id=ind.tpm_filter_expression_read_kpi.htm&release=264.0.0&type=5)**  
    Use the Data Source Filter Expression field of a Data Cloud Read KPI definition to read only specific rows of the Accrual Output Decorated data lake object (DLO). You can filter on the columns of the DLO, including custom columns that you added to the DLO.

#### See Also

- [Understanding How KPI Values are Calculated when Rounding Precision is Defined](https://help.salesforce.com/s/articleView?id=ind.concept_rounding_precision.htm&release=264.0.0&type=5 "Rounding precision keeps KPI values consistent across account plans, claims, and promotions, ensuring rounded period and subperiod values always add up to the correct total, even with carry or an uneven split.")