---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce5c4c1a2f1e2da82022f1d9785e52ea75bb850743ce711d2cc08d211076ec7b
title: Set Up Digital Experience Sites for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_setup_digital_experience_sites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_digital_experience_sites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c33c9103cd9df17b0410c3db174ef368f95573db1a76d627bea205fb47a01145
description: Configure Experience Cloud sites so that external partners and customers can view contract documents, check e-signature status, and access signed contracts.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Set Up Digital Experience Sites for Salesforce Contracts

Configure Experience Cloud sites so that external partners and customers can view contract documents, check e-signature status, and access signed contracts.

Salesforce Contracts supports two types of external user access through Digital Experience sites:

Partner Community Users

Partners can generate and manage contract documents, transition contract states, and submit contracts for e-signature through a Digital Experience site.

Customer Community Plus Users

Customers can view shared contract documents, download signed contracts, review documents in Microsoft 365, and check e-signature status through a Digital Experience site.

- **[Set Up Salesforce Contracts Partner Community User](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_clm_partner_community_user.htm&release=264.0.0&type=5)**  
    Perform these tasks to set up the partner user in Salesforce Contracts.
- **[Set Up Salesforce Contracts Customer Community Plus User](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_cc_plus_user.htm&release=264.0.0&type=5)**  
    Tasks to set up the customer community plus user in Salesforce Contracts.
- **[FLS Requirements for Contract Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_fls_requirements_for_doc_gen.htm&release=264.0.0&type=5)**  
    Contract document generation reads and writes fields on several objects during hydration, persistence, and locking. Without Field-Level Security (FLS) on the required fields, generation silently fails or produces incomplete documents. After you set up the community user, grant FLS on the user's profile or on a permission set assigned to them.