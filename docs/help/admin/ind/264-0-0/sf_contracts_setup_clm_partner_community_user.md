---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b341b016db6ff55ae9afe0e33db6f50996621c140adb5201e36cf0e4f59096f
title: Set Up Salesforce Contracts Partner Community User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_setup_clm_partner_community_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_clm_partner_community_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f7bd93eb1d5bc33d6833ed35459ecacaf0fc63d630f8ad655060b540a44d66d
description: Perform these tasks to set up the partner user in Salesforce Contracts.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Set Up Salesforce Contracts Partner Community User

Perform these tasks to set up the partner user in Salesforce Contracts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note Salesforce Contracts APIs are not supported for Partner Community (Digital Experience) Users

1. Enable Salesforce Digital Experience for Salesforce Contracts Partner Community User
    
    You must configure a domain name, and then enable standard external profiles.
    
    1. From Setup, in the Quick Find box, enter Digital Experiences.
    2. Click **Settings**.
    3. Select the **Enable Digital Experiences** checkbox.
    4. Enter the domain name. Click **Check Availability**.
    5. Click **Save**, and then click **OK**.
    6. From **Settings**, scroll to **Role and User Setting**, and select **Allow using standard external profiles for self-registration, user creation, and login**.
    7. Click **OK**, and then click **Save**.
2. Create a Partner Account for Salesforce Contracts Partner Community User
    
    You must create an account to associate it with a contact.
    
    1. In the **App Launcher**, search for and open **Accounts**.
    2. Click **New**, add the required details, and then save the account.
    3. Open the new account, and from the dropdown menu, select **Enable As Partner**.
        
        ![Enable As Partner option from the account.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_partner_account.png)
3. Clone and Configure a Partner Profile for Salesforce Contracts Partner Community User
    
    On the Profile Setup page, you must clone an existing profile to create a custom profile.
    
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click the name of a profile that’s similar to the one that you want to create, and then in the profile page, click **Clone**.
    3. Enter a profile name.
    4. Click **Save**.
    5. Click **Edit**, next to the cloned profile name.
    6. From the **Standard Object Permissions** section, select access level as read and edit for these objects:
        
        - Contract
        - Contact
        - Account
    7. From the **General User Permissions** section, select the option: **Allow users to generate contract documents and manage contract lifecycles in Digital Experience Partner sites**.
    8. From the **Administrative Permissions** section, select **API Enabled**.
    9. Click **Save**.
    10. From the **Record Type Settings**, select **Contract** and select **Contract Lifecycle Management** as the default record type.
    11. Click **Save**.
    12. From the **Tab Settings**, select **Contract** and change the visibility to **Default On**.
    13. Click **Save**.
4. Create a Salesforce Contracts Partner Community User
    
    You must create a contact and enable it as partner.
    
    1. In the **App Launcher**, search for and open **Contacts**.
    2. Click **New**.
    3. Add the required details in the **Name** field.
    4. In the **Partner Account** field, select the account that you created for your partner community.
        
        ![Select Partner Communities as account name.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_partner_user.png)
    5. Save the contact.
    6. Open the new contact that you created, and then select **Enable Partner User**.
    7. In the New User page, select these items:
        
        User License: Partner Community
        
        Profile: <Name of the cloned profile>
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
        
        Note If you’ve cloned a profile, then in the profile field, select the cloned profile name.
    8. Define other required fields, such as email and nickname.
    9. Select **Salesforce CRM Content User**.
    10. Click **Save**, and then click **OK**.
    11. \[Optional\] From the **Permission Set Assignments**, click **Edit Assignments** and assign **DocGen Run-time Community User** and **CLM Digital Experience Partner User** permission set.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)
        
        Important
        
        If you receive a "Portal Account Owner has No Role" error, assign a role to the owner of the partner account. Then repeat this procedure.
5. Create Salesforce Digital Experience Site for Salesforce Contracts Partner Community User
    
    You must configure a name and URL for a partner portal site.
    
    1. From Setup, in the Quick Find box, enter Digital Experiences.
    2. Click **All Sites**.
    3. Click **New**.
    4. Select the **Partner Central Non Enhanced** template.
    5. Click **Get Started**.
    6. In the **Name** field, enter the name for the digital experience site.
    7. In the optional part of the **URL** field, enter a name.
    8. Click **Create**.
6. Configure Partner Community Digital Experience Site for Salesforce Contracts Partner Community User
    
    You must activate the partner community digital experience site and associate the site to the cloned partner community profile.
    
    1. From Setup, in the Quick Find box, enter Digital Experiences.
    2. Click **All Sites**.
    3. Find the partner community that you created, and then click **Workspaces** | **Administration**.
    4. In **Settings**, click **Activate**. Click **OK**.
    5. In **Preferences**, select **Show All Settings in Workspace**.
    6. Click **Save**.
    7. In **Members**, select **Partner** from the **Search** dropdown.
    8. Select the profile that you cloned earlier from Available Profiles, and then click **Add** to move the profiles to the Selected Profiles list. Click **Save**.
    9. Return to the Digital Experiences All Sites page.
    10. Close the window.
7. Add Contracts Object to the Navigation Menu of Partner Community Digital Experience Site
    
    You must add contract object to the partner portal navigation menu.
    
    1. From Setup, in the Quick Find box, enter Digital Experiences.
    2. Click **All Sites**.
    3. Click **Builder** next to the site created in the previous step.
    4. Click anywhere on the navigation menu bar, and then click **Edit Default Navigation**.
    5. Click **Add Menu Item**.
    6. Enter the following information:
        
        - Name: Contract
        - Type: Salesforce Object
        - Object Type: Contract
        - Default List View: Default
    7. Click **Save Menu**.
    8. Click **Publish**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
        
        Note You can adjust the style and layout of the site theme.For additional information, see [Adjust the Style and Layout of Your Site Theme](https://help.salesforce.com/s/articleView?id=experience.community_builder_theme_adjust.htm&type=5&language=en_US).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
        
        Note E-Signature and Contract Documents page should be available under the List of Pages dropdown. Wait for the builder to refresh, if not available.
8. Define Sharing Rules for Document Generation for Salesforce Contracts Partner Community User
    
    Sharing rules grants partner users read access to records. The documents can be accessed according to the rule. You can create sharing rules based on your business needs. The details of the sharing rules are specific to your organization.
    
    For document generation, create the following types of sharing rules for Document Templates, Omni Data Transformation, and Omni Process.
    
    1. From Setup, in the Quick Find box, enter sharing.
    2. Click **Sharing Settings**.
    3. To set up the sharing rules for Document Templates, Omni Data Transformation, Omni Process, and Object State Definition scroll to the respective Sharing Rules section, and then click **New**.
    4. Define required fields, such as label, rule name, rule type, and share with.
    5. Set up the sharing rules:
        
        See these examples for more details:
        
        - Document templates
            
            Document templates don’t contain sensitive data, and aren't specific to any customer. You can design a sharing rule that shares only the document templates that partner users require.
        
        ![Document Template Sharing Rule settings page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_document_template_sharing_rule_1.png)
    6. Click **Save**.
    7. Repeat steps c-f for Omni Data Transformation Sharing Rules and Omni Process Sharing Rules.
        
        - Omni Data Transformation
            
            This sharing rule provides the partner users read access to the Omnistudio Data Mappers map items associated with document templates and Omniscripts.
            
            ![Omni Data Transformation Sharing Rule settings page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_omni_data_transformation_sharing_rule1_1.png)
        - Omni Process
            
            This sharing rule provides the partner users read access to the Data Mappers map items associated with document templates and Omniscripts.
            
            ![Omni Process Sharing Rule settings page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_omni_process_data_sharing1_1.png)
        - Object State Definition
            
            This sharing rule provides the partner users to access the contract state transition from one state to the other state.
            
            ![Object State Definition Sharing Rule settings page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_object_state_def_1.png)

Before you generate documents, make sure Field-Level Security (FLS) is enabled on the community user's profile or on a permission set assigned to that user. For the list of objects and fields that require FLS, see [FLS Requirements for Contract Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_fls_requirements_for_doc_gen.htm&type=5&language=en_US).