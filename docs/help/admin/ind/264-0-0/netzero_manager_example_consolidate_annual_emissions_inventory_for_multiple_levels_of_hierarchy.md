---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42e0d4b072406ae5f565be7f62ffc2392de1cbc2301dbc218c8a7a900251eeb2
title: "Example: Consolidate Annual Emissions Inventory for Multiple Levels of Hierarchy"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_example_consolidate_annual_emissions_inventory_for_multiple_levels_of_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_example_consolidate_annual_emissions_inventory_for_multiple_levels_of_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad9c5eee443cb81eaf0a9cf6f88e66a22dda9717f27066daa2f2815f2d2db260
description: This example walks you through how to write custom code to consolidate annual emissions inventory for multilevel extended organizations. The inventory is calculated in two stages. First, each subsidiary performs its own carbon accounting and calculates its greenhouse gas (GHG) emissions inventory. Then, the parent company calculates its GHG emissions, sets the percentage allocations and recalculates its inventory to consolidate emissions across its hierarchy. Repeat these steps for all the levels in the hierarchy.
products:
  - Net Zero
release: "264"
---
# Example: Consolidate Annual Emissions Inventory for Multiple Levels of Hierarchy

This example walks you through how to write custom code to consolidate annual emissions inventory for multilevel extended organizations. The inventory is calculated in two stages. First, each subsidiary performs its own carbon accounting and calculates its greenhouse gas (GHG) emissions inventory. Then, the parent company calculates its GHG emissions, sets the percentage allocations and recalculates its inventory to consolidate emissions across its hierarchy. Repeat these steps for all the levels in the hierarchy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To see setting up multiple levels of hierarchy in action, check out this video.

Before you begin:

- Turn on Organizational Boundaries: Multilevel Organizational Hierarchy. See [Enable Net Zero Cloud Features](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&language=en_US).
- Confirm that your Salesforce administrator who is designing the data processing engine is assigned the Edit Calculated Fields user permission.

For example, parent company X has full ownership and financial control of operations company A and company B. Company A is a parent of company C and company D. Company B is a parent of company E.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_example.png)

Example

1. Create accounts for the parent company and the subsidiaries.
2. Create an internal organizational unit record for the parent company and indicate it's the parent in the hierarchy.
3. Define the party-role relationships.
    
      
    | Record Id | Role | Related Role |
    | --- | --- | --- |
    | 1 | Parent | Subsidiary |
    | 2 | Investor | Investee |
4. Define account-account relationships for the relationships between companies in the hierarchy.
    
       
    | Account | Related Account | Party Relationship Type | Is Active |
    | --- | --- | --- | --- |
    | X | A | 1 | Y |
    | X | B | 1 | Y |
    | A | C | 1 | Y |
    | A | D | 1 | Y |
    | B | E | 1 | Y |
5. Configure the emissions allocation rule from the child companies to the parent company.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note The same allocation rule applies to all years.
    
          
    | Allocation from Account | Allocation to Account | Allocated from Scope | Allocated from GHG Category | Allocated to Scope | Allocated to GHG Category | Allocation Percentage |
    | --- | --- | --- | --- | --- | --- | --- |
    | A | X | All Emissions |   | Scope 3 | Investments | 80% |
    | B | X | Scope 1 |   | Scope 1 |   | 50% |
    | B | X | Scope 3 | Purchased Goods and Services | Scope 3 | Investments | 50% |
    | C | A | All Emissions |   | Scope 3 | Investments | 50% |
    | D | A | Scope 1 |   | Scope 3 |   | 30% |
    | E | B | Scope 3 |   | Scope 3 | Investments | 50% |
6. As a Salesforce admin, clone the Calculate Subsidiary Emissions Inventory data processing engine (DPE) template. See [Copy and Activate Net Zero Cloud Data Processing Engine Templates](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_copy_activate_data_processing_engine_templates.htm&language=en_US).
    
    The Calculate Subsidiary Emissions Inventory DPE job calculates subsidiary emissions in a two-level organizational hierarchy.
7. To tailor accounting rollups to your business needs in a multilevel organizational hierarchy, customize the DPE job by writing custom annual emissions inventory recalculate code and activate the job.
8. Assume these emissions values.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note Total emissions are the organization's own emissions. Allocated emissions are the portion of a subsidiary's or investee's emissions that's attributed to the parent company or the investor, based on their ownership percentage or financial investment. Final emissions are the sum of Total and Allocated Emissions.
    
    - The total emissions across all sources of account X = 100 tCO2e
    - The total emissions across all emissions sources of account A = 200 tCO2e
    - The total emissions across all sources of account B = 300 tCO2e
        - B’s Total Scope 1 Emissions = 50 tCO2e
        - B’s Total Scope 2 Location Based Emissions = 50 tCO2e
        - B’s Scope 3 Purchased Goods and Services = 150 tCO2e
        - B’s uncategorized Scope 3 emissions  = 50 tCO2e
        - B’s Total Scope 3 emissions = 200 tCO2e
    - The total emissions across all emissions sources of account C = 400 tCO2e
    - The total emissions across all sources of account D = 600 tCO2e
        - D’s Total Scope 1 Emissions = 150 tCO2e
        - D’s Total Scope 2 Location Based Emissions = 150 tCO2e
        - D’s Scope 3 Purchased Goods and Services = 150 tCO2e
        - D’s uncategorized Scope 3 emissions  = 150 tCO2e
        - D’s Total Scope 3 emissions = 300 tCO2e
    - The total emissions across all sources of account E = 500 tCO2e
        - E’s Total Scope 1 Emissions = 150 tCO2e
        - E’s Total Scope 2 Location Based Emissions = 150 tCO2e
        - E’s Scope 3 Purchased Goods and Services = 150 tCO2e
        - E’s uncategorized Scope 3 emissions  = 50 tCO2e
        - E’s Total Scope 3 emissions = 200 tCO2e
9. Run the DPE job to recalculate the parent annual emissions inventory. See [Run Net Zero Cloud Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_run_net_zero_cloud_data_processing_engine_definition.htm&language=en_US).
    - Allocated emissions for A
        - Allocated Scope 3 Investments emissions for account A allocated from account C = 200 tCO2e (50% of C's emissions)
        - Allocated Scope 3 Investments emissions for account A allocated from account D = 45 tCO2e (30% of D's emissions)
        - Total allocated Scope 3 Emissions (tCO2e) for account A = 245 tCO2e (200 from Account C + 45 from Account D)
        - Final emissions for account A = 200 tCO2e + 245 tCO2e = 445 tCO2e
    - Allocated emissions for B
        - Allocated Scope 3 Investments emissions for account B allocated from account E = 100 tCO2e (50% of E's scope 3 emissions)
        - Total allocated Scope 3 Emissions (tCO2e) for account B = 100 tCO2e
        - Final emission for account B = 300 tCO2e + 100 tCO2e = 400 tCO2e
    - Allocated emissions for X
        - Allocated Scope 3 Investments emissions for account X allocated from account B Purchased Goods and Services = 75 tCO2e (50% of B's S3 Purchased Goods and Services emissions)
        - Allocated Scope 1 emissions for account X allocated from account B Scope 1 = 25 tCO2e (50% of B's Scope 1 emissions)
        - Allocated Scope 3 Investments emissions for account X allocated from account A = 160 tCO2e (80% of A's emissions)
        - Total allocated Scope 3 Emissions (tCO2e) for account X = 235 tCO2e (75 from account B S3 Purchased Goods and Services emissions + 160 from Account A)
        - Total allocated Scope 1 Emissions (tCO2e) for account X = 25 tCO2e (from Account B's Scope 1)
        - Total allocated Emissions (tCO2e) for account X = 25 tCO2e + 235 tCO2e = 260 tCO2e
    - Final emissions for parent account X = Total emissions for account X + Allocated emissions for parent account X = 100 tCO2e + 260 tCO2e = 360 tCO2e

![Represents multilevel organizational hierarchy and its carbon accounting](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_multi_level_org_hierarchy.png)