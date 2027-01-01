---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed972dcb640b4386a6eebbc511164dcac20a2f0e478cadfb58f2983bf9ae9820
title: Set Up Your Org to Gather Social and Governance Data from Affiliates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_prepare_your_org_to_gather_social_and_governance_data_from_subsidiaries_affiliates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_prepare_your_org_to_gather_social_and_governance_data_from_subsidiaries_affiliates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ae5af1a95ed7e58a1eae2ea6ed3bf8f6a0b742f2581be31160af3f0d1cb4adf
description: Enable affiliate companies, such as investors, manage their social and governance data and generate reports by accessing Net Zero Cloud objects through the Experience Cloud site that you create.
products:
  - Net Zero
release: "264"
---
# Set Up Your Org to Gather Social and Governance Data from Affiliates

Enable affiliate companies, such as investors, manage their social and governance data and generate reports by accessing Net Zero Cloud objects through the Experience Cloud site that you create.

To gather social and governance data for affiliate companies, involves these high-level steps.

- To set up roles and permissions for your affiliate companies, [Set Up Access for Your Suppliers, Partners, and Affiliates](https://help.salesforce.com/articleView?id=netzero_setup_access_for_your_suppliers_partners_and_affiliates.htm&language=en_US).
- To create an internal organizational unit that identifies your parent account, [Create an Internal Organizational Unit to Identify the Parent Company](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_an_internal_organizational_unit_to_identify_parent_company.htm&release=264.0.0&type=5 "To consolidate emissions across your organization, create an internal organizational unit that identifies your parent account.").
- Define the company hierarchy or structure by setting up account relationships.
    - To represent a relationship between the parent company and all accounts in the org, [Create a Party-Role Relationship for the Parent Company](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_party_role_relationship_for_parent_company.htm&release=264.0.0&type=5 "Create party-role relationships to define the role of each account in the org, such as parent-subsidiary or company-partner company.").
    - To represent the relationship between the parent company and all accounts, [Create an Account Hierarchy](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_account_hierarchy.htm&release=264.0.0&type=5 "Create an account-account relationship to represent a hierarchy between the parent company and all accounts in the org, such as parent-subsidiary, investor-investee, or company-franchisee.").
- Associate the social and governance records with the affiliate account.
    - If a disclosure reporting period record is associated with an affiliate account and the other social and governance object records associated with the reporting period aren’t associated with an account, it’s considered affiliate company data.
        
        See [Report Social and Governance Data with Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_report_social_and_governance_data.htm&release=264.0.0&type=5 "Enter, store, extract, and report quantitative disclosures in social and governance reports with reference to GRI Standards. All companies must adhere to GRI Universal Standards, but standards that apply to specific sectors and topics need to be reported only if they’re required by governing bodies.").