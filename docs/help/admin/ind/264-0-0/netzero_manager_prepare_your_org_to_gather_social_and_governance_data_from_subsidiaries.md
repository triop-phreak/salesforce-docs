---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c39e358ded949896dafdd9132e57bbdb694446e7c63c0c4cddfb594a06612110
title: Set Up Your Org to Gather Social and Governance Data from Subsidiaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_prepare_your_org_to_gather_social_and_governance_data_from_subsidiaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_prepare_your_org_to_gather_social_and_governance_data_from_subsidiaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13c828a552f59a0daeea865ebb47342add608d790a9c66fdb44a106675ddf940
description: The parent company consolidates social and governance (S&G) data within its organizational structure, and Net Zero Cloud uses the consolidated data to generate disclosure reports.
products:
  - Net Zero
release: "264"
---
# Set Up Your Org to Gather Social and Governance Data from Subsidiaries

The parent company consolidates social and governance (S&G) data within its organizational structure, and Net Zero Cloud uses the consolidated data to generate disclosure reports.

To gather social and governance data for your entire organization, including subsidiary companies, complete these high-level steps.

- Create accounts for your company and for all your subsidiaries and business units. See [Create Accounts for the Extended Organization](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_accounts_extended_organization.htm&release=264.0.0&type=5 "If your company is a conglomerate that has fully owned subsidiaries or largely independent business units, or has grown through mergers and acquisitions, you must account for emissions for the entire organization. Create accounts for your parent company and all your subsidiaries and business units.").
- Create an internal organizational unit that identifies your parent account. See [Create an Internal Organizational Unit to Identify the Parent Company](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_an_internal_organizational_unit_to_identify_parent_company.htm&release=264.0.0&type=5 "To consolidate emissions across your organization, create an internal organizational unit that identifies your parent account.").
- Define the company hierarchy or structure by setting up account relationships.
    - To represent a relationship between the parent company and all accounts in the org, see [Create a Party-Role Relationship for the Parent Company](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_party_role_relationship_for_parent_company.htm&release=264.0.0&type=5 "Create party-role relationships to define the role of each account in the org, such as parent-subsidiary or company-partner company.").
    - To represent the relationship between the parent company and all accounts, see [Create an Account Hierarchy](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_account_hierarchy.htm&release=264.0.0&type=5 "Create an account-account relationship to represent a hierarchy between the parent company and all accounts in the org, such as parent-subsidiary, investor-investee, or company-franchisee.").
- Relate the social and governance records to the subsidiary accounts. Here’s how Net Zero Cloud classifies the data:
    - Subsidiary company data: No disclosure reporting periods relate to an account, and the other child-level social and governance object records related to the reporting period also relate to a subsidiary account.
    - Parent company data: No disclosure period record or other child-level social and governance object records related to the reporting period relate to any account.
        
        See [Report Social and Governance Data with Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_report_social_and_governance_data.htm&release=264.0.0&type=5 "Enter, store, extract, and report quantitative disclosures in social and governance reports with reference to GRI Standards. All companies must adhere to GRI Universal Standards, but standards that apply to specific sectors and topics need to be reported only if they’re required by governing bodies.").