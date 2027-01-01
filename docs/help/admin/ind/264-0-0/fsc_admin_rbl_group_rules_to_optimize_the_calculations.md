---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81c95f966122f94b95e81286737557c68465746e0d7053779af91f743a4af848
title: Group Rules to Optimize the Calculations (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_rbl_group_rules_to_optimize_the_calculations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rbl_group_rules_to_optimize_the_calculations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a11d7b6b5e6ee13003f0a4b41f2f32e271bcc9eea131068ef79a7404c3028291
description: Step-by-step guide to group rules and optimize the rollup of cash balances of all financial accounts to the household.
products:
  - Financial Services
release: "264"
---
# Group Rules to Optimize the Calculations (Managed Package)

Step-by-step guide to group rules and optimize the rollup of cash balances of all financial accounts to the household.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

- Rollup by Lookup (RBL) framework is available and enabled.
    
    For more information, see [Enable the RBL Using Data Processing Engine Framework](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_rbl_dpe_framework.htm&release=264.0.0&type=5 "To enable the new Rollup-by-Lookup (RBL) framework in your Salesforce org, enable the RBL Using Data Processing Engine setting. After you enable the new RBL framework, you can’t create, update, or delete any RBL rules in the old framework.").
- Familiarity with data transformation operations such as joins and appends.
- Familiarity with adding formulas to RBL rules.

Let’s say there’s a requirement to roll up cash balances of all financial accounts to the household with these two rules.

- The cash balances are stored in the cash balance field of the Financial Account object.
- The rollup value is stored in the cash balance field of the Accounts object.

You want to group these two rules in a single Data Processing Engine (DPE) definition to optimize the rollup operation.

The Data Processing Engine Design (DPE) plan to achieve the requirement:

1. Create two data sources with source objects as Accounts and Financial Accounts.
2. Filter the results of the Accounts data source to consider only the RecordType, IndustriesHousehold.
3. Aggregate the Financial Accounts with two aggregates:
    1. Groupby the household id field and sum the balance field.
    2. Groupby the household id field and sum the cash balance field.
4. Create a left outer join to join the results of steps 2 and 3.
    
    This join operation results in a single table that includes the Account Id fields, the aggregate of the balance fields, and the aggregate of the cash balance fields.
5. Writeback with the results of step 4 to the Accounts data source.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The field names that you come across in this example may vary in the org that you are trying to execute the DPE definition. For example they maybe appended with a namespace.

1. Create a data processing engine definition.
    1. From Setup, in the Quick Find box, enter Data Processing Engine, and then select **Data Processing Engine**.
    2. Click **New**.
    3. Enter the name of the definition as Group Total HH Portfolio Value and Calculate.
    4. Click **Create**.
2. Create a data source (Accounts) and select its objects and fields.
    1. On the Data Processing Engine definition page, click **New Data Source**.
    2. Enter the name as Account and Recordtype.
    3. Save your changes.
    4. From the Source Object dropdown list, search for and select **Account**.
    5. Click **Select Fields**.
    6. Select the **Id** and **Balance\_\_c** fields.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note Balance\_\_c is a custom field in the Accounts object to which we will roll up the total cash balance.
    7. Enter the alias name for **Id** as AccountId and for **Balance\_\_c** as AccountBalance.
    8. Click **Done**.
3. Select the related objects and fields for the Account and Recordtype data source.
    1. Click **Add Related Object**.
    2. Select the **RecordType** object.
    3. Click **Select Fields**.
    4. Select the **DeveloperName** and **Id** fields.
    5. Enter the alias name for **Id** as RecordTypeId and for **DeveloperName** as DeveloperName.
    6. Click **Done**.
    7. Save your changes.
4. Create a data source (Financial Account) and select its objects and fields.
    1. On the Data Processing Engine definition page, click **New Data Source**.
    2. Enter the name as Financial Accounts.
    3. Save your work.
    4. From the Source Object list, search for and select **Financial Account**.
    5. Click **Select Fields**.
    6. Select the **Household\_\_c**, **Balance\_\_c**, and **CashBalance\_\_c** fields.
    7. Enter the alias name for **Household\_\_c** as FAHouseholdId, for **Balance\_\_c** as FABalance, and for **CashBalance\_\_c** as FACashBalance.
    8. Click **Done**.
    9. Save your changes.
5. Create a node to filter the Account and Recordtype data source.
    
    1. On the Data Processing Engine definition page, click **New Node**.
    2. In the Select Node Type dropdown list, select **Filter**.
    3. Enter the name as Filter Household Recordtypes.
    4. Click **Create**.
    5. Configure the filter.
        
        Configure the filter so that the result of the Filter Household Recordtypes data source is a filtered set of records with RecordType as IndustriesHousehold. Define these filter conditions.
        
        - Source Node: Account and Recordtype
        - Select Records When: All Conditions are met (AND)
        - Field: DeveloperName
        - Operator: Equals
        - Type: Field
        - Value: IndustriesHousehold
    6. Click **Done**.
    7. Save your changes.
    
    Here’s what the filter conditions look like in the Filter Household Recordtypes data source page.
    
    ![Image showing the filter conditions in the data source](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/rollups_managed_package/fsc_admin_rbl_examples_group_filter.png)
6. Create a node to aggregate the values of the FAbalance fields in the Financial Accounts data source.
    
    1. In the Data Processing Engine definition page, click **New Node**.
    2. In the Select Node Type dropdown list, select **Group and Aggregate**.
    3. Enter the name as Aggregate FA Balances.
    4. Click **Create**.
    5. From the Source Node list, search for and select **Financial Accounts**.
    6. Click **Select Group Fields**.
    7. Select the **Household\_\_c** field.
    8. Click **Add Aggregate** and define the first aggregate.
        
        Under the Aggregate section, configure the aggregate as follows:
        
        - Alias: AggregatedSum
        - Function: Sum
        - Aggregate Field: Balance\_\_c
    9. Click **Add Aggregate** again and define the second aggregate.
        
        Under the Aggregate section, configure the aggregate as follows:
        
        - Alias: CashBalance
        - Function: Sum
        - Aggregate Field: CashBalance\_\_c
    10. Click **Done**.
    11. Save your changes.
    
    Here’s what the aggregation definitions look like in the Aggregate FA Balances data source page.
    
    ![Image showing the aggregates in the data source](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/rollups_managed_package/fsc_admin_rbl_examples_group_aggregate.png)
7. Create a node to join the results of the Filter Household Recordypes node and the Aggregate FA Balances node.
    
    1. On the Data Processing Engine definition page, click **New Node**.
    2. In the Select Node Type dropdown list, select **Join**.
    3. Enter the name as Join FA Aggregates and Household.
    4. Click **Create**.
    5. Configure the join.
        
        Define the following as join conditions.
        
        - Join Type: Left Outer
        - First Node: Filter Household Recordypes
        - Fields (first node): AccountId
        - Second Node: Aggregate FA Balances
        - Fields (second node): AggregatedSum and CashBalance
    6. Map the join fields.
        
        Under the Map Fields section, map fields from the first node to fields from the second node.
        
        - Map the **Id** field from filter to the **Household\_\_C** field from the Financial Accounts data source.
    
    Here’s what the join conditions look like in the Join FA Aggregates and Household data source page.
    
    ![Image showing the join conditions in the data source](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/rollups_managed_package/fsc_admin_rbl_examples_group_join.png)
8. Create a node to write back the results to the Accounts data source.
    1. On the Data Processing Engine definition page, click **New Node**.
    2. In the Select Node Type dropdown list, select **Writeback**.
    3. Enter the name as Account Writeback.
    4. From the Source Node list, search for and select **Join FA Aggregates and Household**.
    5. In the Action Type dropdown list, select **Upsert**.
    6. In the Target Object dropdown list, select **Account**.
    7. Define the field mappings.
        
        Under the Field Mapping section, map the Source Node fields to Target fields.
        
        - Map the FAHouseholdId field to the Id field.
        - Map the AggregateSum field to the Balance\_\_c field.
        - Map the CashBalance field to the Total\_Primary\_Cash\_Value\_\_c field.
        
        Here’s what the writeback configurations like in the Account Writeback data source page.
        
        ![Image showing the writeback rules in the data source](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/rollups_managed_package/fsc_admin_rbl_examples_group_writeback.png)
9. Save your changes.

You can now activate and execute the RBL rule to group rules and optimize the calculations. After you activate the rule, you can also invoke them as actions in flows to orchestrate processes.

#### See Also

- [Perform Rollup-by-Lookup Calculations Faster with Data Processing Engine (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rbl_using_dpe.htm&release=264.0.0&type=5 "Switch to the enhanced Rollup-by-Lookup (RBL) framework and use the superior processing power of CRM Analytics for faster calculation of RBL rules. The RBL framework lets you convert your existing RBL rules into Data Processing Engine definitions. These high-performance definitions significantly reduce the processing time to aggregate financial information. With Data Processing Engine, you have greater flexibility when defining or modifying RBL rules. For example, you can add multiple data sources, define joins and appends, and add formulas to your rules.")