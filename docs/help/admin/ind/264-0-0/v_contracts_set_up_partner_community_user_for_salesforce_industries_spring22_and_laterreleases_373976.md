---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1608b24743c37d980ce337be74db55763fcbcfca28ae665b2658a352843ea221
title: Set Up Partner Community User for Salesforce Industries Spring '22 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_set_up_partner_community_user_for_salesforce_industries_spring22_and_laterreleases_373976.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_partner_community_user_for_salesforce_industries_spring22_and_laterreleases_373976.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9140889b4c7b0236dbad8543bc9afacb292139208d4075f30fe2d091f01a8df
description: Perform these tasks to set up the partner (digital experience) user in Salesforce Industries for document generation.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Set Up Partner Community User for Salesforce Industries Spring '22 and Later Releases

Perform these tasks to set up the partner (digital experience) user in Salesforce Industries for document generation.

## Assign License to the Partner Community User

To generate document versions, you must assign the relevant license to the partner community user.

1. To assign managed package license to the partner community user:
    
    1. In Setup, in the Quick Find box, enter **Installed**.
    2. Click **Installed Packages**.
    3. Click **Manage Licenses** next to target package (Example: Vlocity CMT).
    4. Click **Add Users**.
    5. Add the partner user.
    6. Click **Save**.
2. To assign permission set license to the partner community user:
    
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click the name of the partner user.
        
        Don't click **Edit**.
    3. From the Permission Set Assignments section, click **Edit Assignments**.
    4. Assign these permission sets:
        
        - ContractMgmtInd CME Digital Experience Partner User
        - DocGenInd CME Digital Experience User
    5. Click **Save**.

## Deploy Permission Sets for Partner Community User

To grant permissions, create a permission set for partner users. You can deploy and install sample permission sets and permission set groups. The sample permission sets provide object, class, and Visualforce page access.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

The sample permission sets are recommended set of minimum permissions that cover the basics. You can modify any of the permission sets to meet the needs of your users.

- For CME, see [Deploy Sample Permission Sets and Permission Set Groups](https://help.salesforce.com/s/articleview?id=ind.comms_t_deploy_sample_permission_sets_and_permission_set_groups_243148.htm&type=5). Also, refer to the DocGen Digital Experience partner persona details in, [CLM and DocGen Sample Permission Sets Reference for CME](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_sample_permission_sets_reference_for_cme.htm&release=264.0.0&type=5 "Use CLM and DocGen sample permission sets to extend the features and functionalities of your user licenses.").
- For HINS, see topic Create CLM and DocGen Sample Permission Sets for HINS in the [Post-Install Steps for Contract Lifecycle Management for Vlocity Insurance Spring '22](https://help.salesforce.com/s/articleView?id=ind.v_contracts_post_install_steps_for_contract_lifecycle_management_for_vlocity_insurance_spring22_358231.htm&release=264.0.0&type=5 "To complete the installation for Vlocity CLM, complete these procedures."). Also, refer to the DocGen Digital Experience partner persona details in [CLM and DocGen Sample Permission Set Reference for HINS](https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_and_docgen_sample_permission_set_reference_for_hins_365157.htm&release=264.0.0&type=5 "Use CLM and DocGen permission sets to extend the features and functionalities of your user licenses. Use the sample permission sets, a recommended set of minimum permissions that cover only the basic features, to quickly give the required access to your users. Some permission sets provide read-only access, while others grant the ability to create and edit records. Each permission set grants a different level of access to a different set of objects and fields.").

## Add Omniscripts to the Digital Experience Site for Partner Community User

You can add all the necessary components such as Omniscripts, standard objects tabs for partner community user to be able to generate documents.

Launch LWC Omniscripts in Communities and Lightning Pages using the generated Omniscript Component. To add Omniscripts, see [Add an LWC Omniscript to a Lightning or Experience Page](https://help.salesforce.com/s/articleview?id=xcloud.os_add_an_lwc_omniscript_to_a_lightning_or_experience_page.htm&type=5).

- **[Enable Salesforce Digital Experience for Partner Community User](https://help.salesforce.com/s/articleView?id=ind.v_contracts_enable_salesforce_digital_experience_for_partner_community_user_374010.htm&release=264.0.0&type=5)**  
    Enable Salesforce Digital Experiences, configure a domain name, and then enable standard external profiles.
- **[Create an Account for Partner Community User](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_an_account_for_partner_community_user_374038.htm&release=264.0.0&type=5)**  
    Create an account and associate it with a contact.
- **[Create a Partner Community User](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_a_partner_community_user_374051.htm&release=264.0.0&type=5)**  
    Create a contact and enable it as partner.
- **[Create a Digital Experience Site for Partner Community User](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_a_digital_experience_site_for_partner_community_user_374137.htm&release=264.0.0&type=5)**  
    Configure a name and a URL for the digital experience site.
- **[Configure Digital Experience Site for Partner Community User](https://help.salesforce.com/s/articleView?id=ind.v_contracts_configure_digital_experience_site_for_partner_community_user_374162.htm&release=264.0.0&type=5)**  
    Activate the partner community digital experience site and associate the site to a partner community profile and assign relevant permission sets.
- **[Assign Permission Sets to a Partner Community User](https://help.salesforce.com/s/articleView?id=ind.v_contracts_assign_permission_sets_to_a_partner_community_user_374207.htm&release=264.0.0&type=5)**  
    Assign relevant permission sets such as CLMInd Runtime All, CLMInd DocuSign Runtime All, DocGenInd Runtime All.
- **[Add Vlocity Document Template Library for Partner Community User](https://help.salesforce.com/s/articleView?id=ind.v_contracts_add_vlocity_document_template_library_for_partner_community_user_374234.htm&release=264.0.0&type=5)**  
    To generate document versions, you must add the partner user as a member to the library.