---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ee6163ff264479ba86d2a68c926f31b8f25b59a6ce6ca0a11a8a7c749f3c046
title: Set Up Salesforce Contracts Customer Community Plus User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_setup_cc_plus_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_setup_cc_plus_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a145422e1484c956950305866003c4d28ca1ba6be7830f2ebb7a12e3f2fc2c8
description: Tasks to set up the customer community plus user in Salesforce Contracts.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Set Up Salesforce Contracts Customer Community Plus User

Tasks to set up the customer community plus user in Salesforce Contracts.

Turn on the Customer Community Plus for Salesforce Contracts settings.

1. Configure a domain name, and then enable standard external profiles.
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **Settings**.
    2. Select **Enable Digital Experiences**.
    3. Enter a domain name, and then click **Check Availability**.
    4. Click **Save**, and then click **OK**.
    5. From Settings, scroll to Role and User Setting, and select **Allow using standard external profiles for self-registration, user creation, and login**.
    6. Click **OK**, and then click **Save**.
2. Create a customer community plus account and associate it with a contact.
    1. In the App Launcher, search for and open **Accounts**.
    2. Click **New**, add the required details, and then save the account.
3. Clone and configure a customer community plus profile.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click the name of a profile that’s similar to the one that you want to create, and then in the profile page, click **Clone**.
    3. Enter a profile name.
    4. Click **Save**.
    5. Click **Edit**, next to the cloned profile name.
    6. In the Administrative Permissions section, select **API Enabled**.
    7. Click **Save**.
4. Create a customer community plus user by creating a contact under an account and enable it as customer.
    1. In the App Launcher, search for and open **Contacts**.
    2. Click **New**.
    3. Add the required details in the **Name** field.
    4. Save the contact.
    5. Open the new contact that you created, and then select **Enable Customer User**.
    6. In the New User page, select these items:
        
        User License: Customer Community Plus
        
        Profile: <Name of the cloned profile>
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
        
        Note If you’ve cloned a profile, then in the profile field, select the cloned profile name.
    7. Define other required fields, such as email and nickname.
    8. Select **Salesforce CRM Content User**.
    9. Click **Save**, and then click **OK**.
    10. \[Optional\] From the Permission Set Assignments, click **Edit Assignments** and assign DocGen Run-time Community User, and Contract Management CC Plus Digital Experience User permission set.
5. [Create an Experience Cloud Site for Customer Community Plus Users](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_an_experience_cloud_site_for_customer_community_plus_users.htm&release=264.0.0&type=5 "Create an Experience Cloud site so that external users can view contract documents, check e-signature status, and access signed contracts.").
6. Activate the customer community plus digital experience site and associate the site to the cloned customer community plus profile.
    1. From Setup, in the Quick Find box, enter Digital Experiences, and click **All Sites**.
    2. Find the customer community plus site that you created, and then click **Workspaces** | **Administration**.
    3. In Settings, click **Activate**, and then click **OK**.
    4. In Preferences, select the **Show All Settings in Workspace**.
    5. Click **Save**.
    6. In Members, select **Customer** from the Search dropdown.
    7. Select the profile that you cloned earlier from Available Profiles, and then click **Add** to move the profiles to the Selected Profiles list. Click **Save**.
    8. Return to the Digital Experiences All Sites page.
    9. Close the window.

Before you generate documents, make sure Field-Level Security (FLS) is enabled on the community user's profile or on a permission set assigned to that user. For the list of objects and fields that require FLS, see [FLS Requirements for Contract Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_fls_requirements_for_doc_gen.htm&type=5&language=en_US).

- **[Create an Experience Cloud Site for Customer Community Plus Users](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_an_experience_cloud_site_for_customer_community_plus_users.htm&release=264.0.0&type=5)**  
    Create an Experience Cloud site so that external users can view contract documents, check e-signature status, and access signed contracts.
- **[Actions Available for Customer Community Plus Users in Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.actions_available_for_customer_community_plus_users.htm&release=264.0.0&type=5)**  
    Users with the CLM Digital Experience Partner or CLM Runtime User permission set can share contract documents with Customer Community Plus users. After the contract documents are shared, Customer Community Plus users can access the documents through the Customer Community portal. Within the portal, they can perform a range of actions on the shared documents.