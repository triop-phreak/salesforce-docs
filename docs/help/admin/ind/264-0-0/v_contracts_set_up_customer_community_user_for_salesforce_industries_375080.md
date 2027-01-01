---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69871c291e1e6354d83eced883609000b2409895c484587b21e9538715e9705d
title: Set Up Customer Community User for Salesforce Industries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_set_up_customer_community_user_for_salesforce_industries_375080.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_customer_community_user_for_salesforce_industries_375080.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb94d20eb6c55eea7393ae6372449708bcd63cc2c7af3f9814342a0b35628eb3
description: Perform these tasks to set up the customer community (digital experience) user in Salesforce Industries for document generation. For server-side document generation to work, the execution mode for Integration Procedure must be set to Synchronous. Otherwise, document generation will fail for digital experience users.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Set Up Customer Community User for Salesforce Industries

Perform these tasks to set up the customer community (digital experience) user in Salesforce Industries for document generation. For server-side document generation to work, the execution mode for Integration Procedure must be set to Synchronous. Otherwise, document generation will fail for digital experience users.

- Enable Salesforce Digital Experience for Customer Community User
- Create an Account for Customer Community User
- Create a Customer Community User
- Set Up Customer Community User for Salesforce Industries
- Create a Digital Experience Site for Customer Community User
- Configure Digital Experience Site for Customer Community User
- Set Up Customer Community User for Salesforce Industries
- Assign Permission Sets to a Customer Community User
- Add Vlocity Document Template Library for Customer Community User
- Run Apex Code for Customer Community User
- Set Up Apex Trigger for Customer Community User

## Assign License to the Customer Community User

To generate document versions, you must assign the relevant license to the customer community user.

- To assign managed package license to the customer community user:
    - In Setup, in the Quick Find box, enter **Installed**.
    - Click **Installed Packages**.
    - Click **Manage Licenses** next to target package (Example: Vlocity CMT).
    - Click **Add Users**.
    - Add the customer community user.
    - Click **Save**.
- To assign permission set license to the customer community user:
    
    - From Setup, in theQuick Find box, enterUsers, and then select**Users**.
    - Click the name of the customer community user.
        
        Don't click **Edit**.
    - From the Permission Set Assignments section, click **Edit Assignments**.
    - Assign DocGenInd CME Digital Experience User permission set.
    - Click **Save**.

## Deploy Permission Sets for Customer Community User

To grant permissions, create a permission set for customer community users. You can deploy and install sample permission sets and permission set groups. The sample permission sets provide object, class, and Visualforce page access.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

The sample permission sets are recommended set of minimum permissions that cover the basics. You can modify any of the permission sets to meet the needs of your users.

- For CME, see [Deploy Sample Permission Sets and Permission Set Groups](https://help.salesforce.com/s/articleview?id=ind.comms_t_deploy_sample_permission_sets_and_permission_set_groups_243148.htm&type=5). Also, refer to the DocGen Digital Experience Customer persona details in, [CLM and DocGen Sample Permission Sets Reference for CME](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_sample_permission_sets_reference_for_cme.htm&release=264.0.0&type=5 "Use CLM and DocGen sample permission sets to extend the features and functionalities of your user licenses.").
- For HINS, see topic Create CLM and DocGen Sample Permission Sets for HINS in the [Post-Install Steps for Contract Lifecycle Management for Vlocity Insurance Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_post_install_steps_for_contract_lifecycle_management_for_vlocity_insurance_spring22_358231.htm&release=264.0.0&type=5 "To complete the installation for Vlocity CLM, complete these procedures."). Also, refer to the DocGen Digital Experience Customer persona details in [CLM and DocGen Sample Permission Set Reference for HINS](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_sample_permission_set_reference_for_hins_365157.htm&release=264.0.0&type=5 "Use CLM and DocGen permission sets to extend the features and functionalities of your user licenses. Use the sample permission sets, a recommended set of minimum permissions that cover only the basic features, to quickly give the required access to your users. Some permission sets provide read-only access, while others grant the ability to create and edit records. Each permission set grants a different level of access to a different set of objects and fields.").

## Add Omniscripts to the Digital Experience Site for Customer Community User

You can add all the necessary components such as Omniscripts, standard objects tabs for customer community user to be able to generate documents.

Launch LWC Omniscripts in Communities and Lightning Pages using the generated Omniscript Component. To add Omniscripts, see [Add an LWC Omniscript to a Lightning or Experience Page](https://help.salesforce.com/s/articleview?id=xcloud.os_add_an_lwc_omniscript_to_a_lightning_or_experience_page.htm&type=5).

- **[Enable Salesforce Digital Experience for Customer Community User](https://help.salesforce.com/s/articleView?id=ind.v_contracts_enable_salesforce_digital_experience_for_customer_community_user_375120.htm&release=264.0.0&type=5)**  
    Enable Salesforce Digital Experiences, configure a domain name, and then enable standard external profiles.
- **[Create an Account for Customer Community User](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_an_account_for_customer_community_user_375148.htm&release=264.0.0&type=5)**  
    Create an account and associate it with a contact.
- **[Create a Customer Community User](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_a_customer_community_user_375158.htm&release=264.0.0&type=5)**  
    Create a contact and enable it as customer community user.
- **[Create a Digital Experience Site for Customer Community User](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_a_digital_experience_site_for_customer_community_user_375236.htm&release=264.0.0&type=5)**  
    Configure a name and a URL for the digital experience site.
- **[Configure Digital Experience Site for Customer Community User](https://help.salesforce.com/s/articleView?id=ind.v_contracts_configure_digital_experience_site_for_customer_community_user_375261.htm&release=264.0.0&type=5)**  
    Activate the customer community digital experience site and associate the site to a customer community profile and assign relevant permission sets.
- **[Assign Permission Sets to a Customer Community User](https://help.salesforce.com/s/articleView?id=ind.v_contracts_assign_permission_sets_to_a_customer_community_user_375306.htm&release=264.0.0&type=5)**  
    Assign DocGen relevant community permission sets such as DocGenInd Runtime All, DocGenInd DocuSign Runtime All to the user.
- **[Add Vlocity Document Template Library for Customer Community User](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_vlocity_document_template_library_for_customer_community_user_375331.htm&release=264.0.0&type=5)**  
    To generate document versions, you must add the customer community user as a member to the library.
- **[Run Apex Code for Customer Community User](https://help.salesforce.com/s/articleView?id=ind.v_contracts_run_apex_code_for_customer_community_user_375357.htm&release=264.0.0&type=5)**  
    Run the apex code to enable customer community users to generate documents. Before running the Apex code, you must make a note of the customer community name from the All Sites, and replace the community name place holder in the code.
- **[Set Up Apex Trigger for Customer Community User](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_apex_trigger_for_customer_community_user_375394.htm&release=264.0.0&type=5)**  
    To support document generation for customer community users, you must set up an apex trigger. The apex trigger checks for changes when you upload or replace a document in the template or when you create a document template.