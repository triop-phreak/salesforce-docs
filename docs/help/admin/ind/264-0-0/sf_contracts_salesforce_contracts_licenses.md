---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7449b9f15d9708c4b6158b96ba512522847ca8ef122bfe6b63c7c676b722df75
title: Salesforce Contracts Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_salesforce_contracts_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_salesforce_contracts_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d41e78c76a1ba0af44cc743357150c14638a02b7492f8cf171e124bd31b1c109
description: Salesforce Contracts requires specific add-on licenses and permission sets to grant users the appropriate level of access.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Salesforce Contracts Licenses

Salesforce Contracts requires specific add-on licenses and permission sets to grant users the appropriate level of access.

Each Salesforce Contracts add-on license includes a corresponding platform license and permission set license. Assign permission sets based on each user's role — for example, administrators who configure contract types and state models need different permissions than users who create and negotiate contracts.

Salesforce Contracts Analytics and Contracts AI each require separate permission set licenses in addition to the core Salesforce Contracts license.

- **[Personas and Permission Set Licenses for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_permission_set_licenses_for_salesforce_contracts_.htm&release=264.0.0&type=5)**  
    Permission set licenses give users incremental access to features that aren't included in their user licenses. Users can be assigned any number of permission set licenses. Personas define what different types of users can do in Salesforce Contracts. Each persona is mapped to specific responsibilities and permission sets that determine the level of access a user has.
- **[Permission Sets Combination for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_permission_sets_combination_for_salesforce_contracts.htm&release=264.0.0&type=5)**  
    Many of the tasks requires that you understand permission set combinations. The section provides a detailed mapping of the Salesforce Contracts personas with the required permissions sets.
- **[Permission Set Licenses for Salesforce Contracts Analytics](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_psl_for_salesforce_contracts_analytics.htm&release=264.0.0&type=5)**  
    Either Revenue Intelligence PSL or CRM Analytics Plus PSL must be available alongside CLM Analytics PSL, which is bundled with all Industry Analytics SKUs. Your subscription determines which PSLs are accessible for user assignment.
- **[Permission Set Licenses for Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_permission_set_licenses_for_contracts_ai.htm&release=264.0.0&type=5)**  
    You need a combination of licenses to use Contracts AI.
- **[Permission Set Licenses for Document Playbook](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_docplaybook_psls.htm&release=264.0.0&type=5)**  
    The Document Playbook User permission set license provisions Document Playbook for both designers and users. Assign the Document Playbook Add-On with your existing Salesforce Contracts subscription to enable document playbook.
- **[Add Salesforce Contracts Licenses and Install Omnistudio Package](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_add_salesforce_contracts_licenses_and_install_omnistudio_package.htm&release=264.0.0&type=5)**  
    Add the required Salesforce Contracts licenses to your org. If your implementation uses Omniscript-driven state transitions, Omnistudio document generation, or Data Mapper integrations, also install the Omnistudio package.