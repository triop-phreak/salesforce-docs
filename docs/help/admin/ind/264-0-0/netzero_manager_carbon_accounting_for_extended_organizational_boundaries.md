---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c044edef2ec152878d7fe373013448924abb59ab812cb0df886ea703968acc3
title: Carbon Accounting for Extended Organizational Boundaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_carbon_accounting_for_extended_organizational_boundaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_carbon_accounting_for_extended_organizational_boundaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e414917bf9ea0024007ccb5fe6fe6a4359e1b34c55df71be123e5b8e479ca5d5
description: Perform carbon accounting for extended organizational boundaries, such as subsidiaries of the parent company, within a single organization. The subsidiaries provide their consumption and procurement data across the various emissions sources. Net Zero Cloud then uses the data to calculate the emissions inventory based on the consumption and procurement data. For a multilevel organizational hierarchy, tailor your accounting rollups to your specific needs by writing custom code.
products:
  - Net Zero
release: "264"
---
# Carbon Accounting for Extended Organizational Boundaries

Perform carbon accounting for extended organizational boundaries, such as subsidiaries of the parent company, within a single organization. The subsidiaries provide their consumption and procurement data across the various emissions sources. Net Zero Cloud then uses the data to calculate the emissions inventory based on the consumption and procurement data. For a multilevel organizational hierarchy, tailor your accounting rollups to your specific needs by writing custom code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The parent company consolidates the greenhouse gas emissions within its organizational structure, for effective greenhouse gas management and reporting.

- **[Set Up Your Company Organizational Structure](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_set_up_company_organizational_structure.htm&release=264.0.0&type=5)**  
    If your company is a conglomerate that has fully owned subsidiaries or largely independent business units, or has grown through mergers and acquisitions, you must account for emissions for the entire organization. This emissions data can be used to perform carbon accounting for your organization and your subsidiaries.
- **[Create Accounts for the Extended Organization](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_accounts_extended_organization.htm&release=264.0.0&type=5)**  
    If your company is a conglomerate that has fully owned subsidiaries or largely independent business units, or has grown through mergers and acquisitions, you must account for emissions for the entire organization. Create accounts for your parent company and all your subsidiaries and business units.
- **[Create an Internal Organizational Unit to Identify the Parent Company](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_an_internal_organizational_unit_to_identify_parent_company.htm&release=264.0.0&type=5)**  
    To consolidate emissions across your organization, create an internal organizational unit that identifies your parent account.
- **[Create Party-Role Relationships](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_party_role_relationship_for_parent_company.htm&release=264.0.0&type=5)**  
    Create party-role relationships to define the role of each account in the org, such as parent-subsidiary or company-partner company.
- **[Create an Account Hierarchy](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_account_hierarchy.htm&release=264.0.0&type=5)**  
    Create an account-account relationship to represent a hierarchy between the parent company and all accounts in the org, such as parent-subsidiary, investor-investee, or company-franchisee.
- **[Allocate Emissions to a Parent Company](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_allocate_emissions_from_child_account_to_parent_company.htm&release=264.0.0&type=5)**  
    As the parent company, you can allocate a portion of a partner’s or subsidiary’s emissions to your company. For example, if your company X has a subsidiary A and an external partner B, you can input percentage allocation that can be allocated from A to X and from B to X.
- **[How to Calculate Inventory for Emissions from Subsidiaries](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_inventory_is_calculated_for_extended_organization.htm&release=264.0.0&type=5)**  
    Net Zero Cloud consolidates the annual emissions and procurement activities across a company’s subsidiaries or joint ventures to calculate the total annual emissions inventory for the parent company in a two-level extended organization. As the parent company, you account for emissions for each entity in your organizational boundary separately and then roll them up to your company.
- **[Example: Consolidate Annual Emissions Inventory from Subsidiary Companies to Parent Company for Two-Level Organizational Hierarchy](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_example_consolidate_annual_emssn_inventory_from_subsidiary_co_to_parent_co.htm&release=264.0.0&type=5)**  
    This example walks you through how to set up accounts for a parent company and its subsidiaries to consolidate annual emissions inventory for a two-level extended organization. The inventory is calculated in two stages. First, each subsidiary performs its own carbon accounting and calculates its greenhouse gas (GHG) emissions inventory. Then, the parent company calculates its GHG emissions, sets the percentage allocations and recalculates its inventory to consolidate emissions across its hierarchy.
- **[Example: Consolidate Annual Emissions Inventory for Multiple Levels of Hierarchy](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_example_consolidate_annual_emissions_inventory_for_multiple_levels_of_hierarchy.htm&release=264.0.0&type=5)**  
    This example walks you through how to write custom code to consolidate annual emissions inventory for multilevel extended organizations. The inventory is calculated in two stages. First, each subsidiary performs its own carbon accounting and calculates its greenhouse gas (GHG) emissions inventory. Then, the parent company calculates its GHG emissions, sets the percentage allocations and recalculates its inventory to consolidate emissions across its hierarchy. Repeat these steps for all the levels in the hierarchy.