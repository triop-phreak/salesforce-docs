---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0055d7f5a1fdb1b4e9d1efc9b942f2e720ef86d4741c889dbf52e6b3169f436
title: Set Up Your Org for Partner Community Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_set_up_your_org_for_partner_community_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_set_up_your_org_for_partner_community_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ae44ca5d85dc692fe3bdb723803f9b45430244f6920f67da8de889e1276a0dc
description: The parent company consolidates greenhouse gas emissions within its organizational structure from partner community users. Net Zero Cloud uses the consolidated data to calculate the emissions inventory based on the consumption and procurement data.
products:
  - Net Zero
release: "264"
---
# Set Up Your Org for Partner Community Users

The parent company consolidates greenhouse gas emissions within its organizational structure from partner community users. Net Zero Cloud uses the consolidated data to calculate the emissions inventory based on the consumption and procurement data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To account for emissions for your entire organization, which includes your franchisee or portfolio company, involves these steps.

- As a Salesforce administrator, configure your permissions and settings:
    - To use data processing engine, assign yourself the Data Pipelines Base User, Data Processing Engine Psl, and Carbon Accounting for Partners User License permission set licenses. See [Assign a Permission Set License to Users](https://help.salesforce.com/articleView?id=netzero_admin_assign_permset_license.htm&language=en_US).
    - To aggregate emissions using data processing engine definitions, [Enable Data Pipelines](https://help.salesforce.com/articleView?id=netzero_setup_enable_data_pipelines.htm&language=en_US).
    - To account for emissions for your extended organizational boundaries, enable the Manage Carbon Accounting for Extended Organizational Boundaries setting. See [Enable Net Zero Cloud Features](https://help.salesforce.com/articleView?id=netzero_setup_enable_add_netzero_settings.htm&language=en_US).
        
        For additional details, contact your account executive.
- To create account for your parent company, [Create Accounts for the Extended Organization](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_accounts_extended_organization.htm&release=264.0.0&type=5 "If your company is a conglomerate that has fully owned subsidiaries or largely independent business units, or has grown through mergers and acquisitions, you must account for emissions for the entire organization. Create accounts for your parent company and all your subsidiaries and business units.").
- To create account for your partner community users, [Set Up Access for Your Suppliers, Partners, and Affiliates](https://help.salesforce.com/articleView?id=netzero_setup_access_for_your_suppliers_partners_and_affiliates.htm&language=en_US).
- To create an internal organizational unit that identifies your parent account, [Create an Internal Organizational Unit to Identify the Parent Company](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_an_internal_organizational_unit_to_identify_parent_company.htm&release=264.0.0&type=5 "To consolidate emissions across your organization, create an internal organizational unit that identifies your parent account.").
- Define the company hierarchy or structure by setting up account relationships:
    - To represent a relationship between the parent company and all accounts in the org, [Create Party-Role Relationships](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_party_role_relationship_for_parent_company.htm&release=264.0.0&type=5 "Create party-role relationships to define the role of each account in the org, such as parent-subsidiary or company-partner company.").
    - To represent the relationship between the parent company and all accounts, [Create an Account Hierarchy](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_account_hierarchy.htm&release=264.0.0&type=5 "Create an account-account relationship to represent a hierarchy between the parent company and all accounts in the org, such as parent-subsidiary, investor-investee, or company-franchisee.").
- To represent what portion of emissions are allocated from partner company to parent company, [Allocate Emissions to a Parent Company](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_allocate_emissions_from_child_account_to_parent_company.htm&release=264.0.0&type=5 "As the parent company, you can allocate a portion of a partner’s or subsidiary’s emissions to your company. For example, if your company X has a subsidiary A and an external partner B, you can input percentage allocation that can be allocated from A to X and from B to X.").