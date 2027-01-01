---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c14102faa3b0bbf1fdba98b74cb86c0fd4f513cca1bc5c54b905c27e266ce2f
title: "Example: Consolidate Annual Emissions Inventory from Subsidiary Companies to Parent Company for Two-Level Organizational Hierarchy"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_example_consolidate_annual_emssn_inventory_from_subsidiary_co_to_parent_co.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_example_consolidate_annual_emssn_inventory_from_subsidiary_co_to_parent_co.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 635154a79603012f939136f2794d9c6138000ec6907427511ec229a1c0b87e01
description: This example walks you through how to set up accounts for a parent company and its subsidiaries to consolidate annual emissions inventory for a two-level extended organization. The inventory is calculated in two stages. First, each subsidiary performs its own carbon accounting and calculates its greenhouse gas (GHG) emissions inventory. Then, the parent company calculates its GHG emissions, sets the percentage allocations and recalculates its inventory to consolidate emissions across its hierarchy.
products:
  - Net Zero
release: "264"
---
# Example: Consolidate Annual Emissions Inventory from Subsidiary Companies to Parent Company for Two-Level Organizational Hierarchy

This example walks you through how to set up accounts for a parent company and its subsidiaries to consolidate annual emissions inventory for a two-level extended organization. The inventory is calculated in two stages. First, each subsidiary performs its own carbon accounting and calculates its greenhouse gas (GHG) emissions inventory. Then, the parent company calculates its GHG emissions, sets the percentage allocations and recalculates its inventory to consolidate emissions across its hierarchy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

For example, parent company X has full ownership and financial control of operations A and B.

![Relationship between parent account and subsidiaries](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_expansion_account_hierarchy.png)

Before you begin, turn on Organizational Boundaries: Two-Level Organizational Hierarchy. See [Enable Net Zero Cloud Features](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&language=en_US).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_example.png)

Example

1. Create accounts for the parent company and the subsidiaries.
2. Create an internal organizational unit record for the parent company and indicate it is the parent in the hierarchy.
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
5. Configure the emissions allocation rule from the child companies to the parent company.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note The same allocation rule applies to all years.
    
          
    | Allocation from Account | Allocation to Account | Allocated from Scope | Allocated from GHG Category | Allocated to Scope | Allocated to GHG Category | Allocation Percentage |
    | --- | --- | --- | --- | --- | --- | --- |
    | A | X | All Emissions |   | Scope 3 | Investments | 80% |
    | B | X | Scope 1 |   | Scope 1 |   | 50% |
    | B | X | Scope 3 | Purchased Goods and Services | Scope 3 | Investments | 50% |
6. For each subsidiary account, click **Recalculate** to recalculate the annual emissions inventory.
    - The total emissions across all emissions sources of account A = 200 tCO2e
    - The total emissions across all sources of account B = 300 tCO2e
        - B’s Total Scope 1 Emissions = 50 tCO2e
        - B’s Total Scope 2 Location Based Emissions = 50 tCO2e
        - B’s Total Scope 3 emissions = 200 tCO2e
            - B’s Scope 3 Purchased Goods and Services = 150 tCO2e
            - B’s uncategorized Scope 3 emissions  = 50 tCO2e
7. For the parent account, click **Recalculate** to recalculate the annual emissions inventory.
    
    - The total emissions across all sources of account X = 100 tCO2e
    - The allocated Scope 3 Investments emissions for account X allocated from account A = 160 tCO2e (80% of A’s emissions)
    - The allocated Scope 1 emissions for account X allocated from account B = 50 tCO2e (100% of  B’s Total Scope 1 emissions)
    - The allocated Scope 3 Investments emissions for account X from account B = 75 tCO2e (50% of B’s Scope 3 Purchased Goods and Services emissions)
    - Allocated Scope 1 Emissions (tCO2e) for account X = 25 tCO2e
    - Allocated Scope 2 Emissions (tCO2e) for account X (by default, the location-based emissions are selected) = 50 tCO2e
    - Emissions Allocated To Investments Category (tCO2e) for account X (from A and B) = 235 tCO2e
    - Allocated Scope 3 Emissions (tCO2e) for account X = 50 tCO2e
    - Final emissions for parent account X = Total emissions for account X + Allocated emissions for parent account X =
        
        100 tCO2e + 385 tCO2e = 485 tCO2e
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
        
        Note To calculate allocated emissions (emissions from its subsidiaries), emissions aren’t aggregated directly from the subsidiary's annual emissions inventory. Instead, all subsidiary's carbon footprints associated with a subsidiary account (where the emissions source is linked to a subsidiary account) are aggregated to calculate the allocated emissions. Consequently, any emissions overridden in a subsidiary's annual emissions inventory won’t be included in the parent company's allocated emissions.
    
    ![Parent annual emissions inventory calculation from subsidiaries](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_expansion_emissions_calc1.png)
8. For the parent account, to view the subsidiary’s allocated emissions split by categories, open the Annual Emissions Inventory Extension related list.
    
    - The allocated Scope 1 Emissions Data center = 25 tCO2e
    - The allocated Scope 1 Emissions Commercial Building =25 tCO2e
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note Currently, emissions allocations added from a subsidiary account to a parent account are not supported.