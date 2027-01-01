---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d93d5b8419708c3db982f5050b19a4c6ce5054dd5ee42254bbf5e9ef75dc1d1
title: Enable Financial Account and Related Standard Objects in a Self-Service Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fam_setup_self_service_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fam_setup_self_service_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6bf27e2b833d3f8d4235d02e6faa6d7e5ae99b316ab5c26b97326e7170eac78
description: Your Experience Cloud users can launch the Financial Account and related standard objects directly from a self-service portal, such as the Financial Services Client Portal.
products:
  - Financial Services
release: "264"
---
# Enable Financial Account and Related Standard Objects in a Self-Service Portal

Your Experience Cloud users can launch the Financial Account and related standard objects directly from a self-service portal, such as the Financial Services Client Portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d336596e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d336596e72 ">To create profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d336596e72 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d336596e72 ">To create a Financial Services Client Portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d336596e72 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and
                Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d336596e72 ">To customize a Financial Services Client Portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d336596e72 ">
              <p>Be a member of the portal AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the portal AND View Setup and Configuration AND an experience admin, publisher, or
                builder in that portal</p>
            </td>

          </tr>
        </tbody>
      </table>

Create and configure the Digital Experience site, and make the Financial Account and related standard objects available to your portal users.

## Create a Customer Community User Profile

To control access to Financial Services Cloud features, create a profile for portal users with the appropriate permissions by cloning a community user profile.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Locate the user profile that maps to your customer community license, and click **Clone**.
3. Enter a name for the cloned profile, and save your changes.
    
    For example, Banking Customer Community User
4. On the Profile Edit page, click **Edit**.
5. Configure the required permissions for these objects:
    
    - Account
    - Contact
    - FinancialAccount
    - FinancialAccountParty
    - FinancialAccountBalance
    - FinancialAccountAddress
    - FinancialAccountStatement
    - FinancialAccountTransaction
    - FinancialAccountFee
    - PartyFinancialAsset
    - PartyFinclAssetAddlOwner
    - FinclAcctPtyFinclAsset
    - PartyFinancialLiability
    - PartyFinclLiabAddlBrwr
    - IssuedCard
    - FinancialSecurity
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important For the Account and Contact objects, you can assign only the Read permission.
6. Save your changes.

## Create a Customer Community User

Create a contact and enable the contact as a customer community user.

1. In the App Launcher, find and select **Accounts**.
2. Click **New**.
3. Add the required details, and then save the account.
4. In the App Launcher, find and select **Contacts**.
5. Click **New**.
6. In Account Name, select the account that you created for your customer community in an earlier step.
7. Save the contact.
8. Open the contact that you created, click the dropdown, and select **Enable Customer User**.
9. On the New User page, select **Customer Community** as the user license, and **Customer Community User** as the profile.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note If you cloned an existing customer community profile, then in the profile field, select the cloned profile name.
10. Define the other required fields, such as email and nickname.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important If you receive the Portal Account Owner has No Role error message, assign a profile to the owner of the customer community account. Then repeat this procedure.
11. Save your changes.

## Create and Configure a Digital Experience Site for Experience Cloud Users

Enable Salesforce Digital Experience, configure a domain name, and then enable standard external profiles. Configure a name and a URL for the digital experience site.

1. Enable Salesforce Digital Experience for Customer Community User. See [Enable Digital Experience](https://help.salesforce.com/s/articleView?id=ind.v_contracts_enable_salesforce_digital_experience_for_customer_community_user_375120.htm&language=en_US).
2. Create a Digital Experience Site for Customer Community User. See [Create a Digital Experience Site](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_a_digital_experience_site_for_customer_community_user_375236.htm&language=en_US).
3. Configure a Digital Experience Site for Customer Community User. See [Configure Digital Experience Site](https://help.salesforce.com/s/articleView?id=ind.v_contracts_configure_digital_experience_site_for_customer_community_user_375261.htm&language=en_US).

## Make the Financial Account and Standard Objects Visible to Your Portal Users

Configure the navigation menu so that your Experience Cloud users can view the Financial Account and related standard objects.

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Next to your Financial Services Client Portal site, click **Builder**.
3. To add an object to the navigation menu:
    
    1. In Experience Builder, click the **Settings** icon.
    2. In the Settings pane, click **Navigation**.
    3. Click the arrow next to Default Navigation, and then click **Edit**.
    4. Click **Add Menu Item**.
    5. Enter a name for the menu item.
        
        For example, if you are adding the Financial Account object, then enter the name as Financial Accounts.
    6. In Type, select **Salesforce Object**, and in Object Type, select **Financial Account**.
    7. Save your changes.
    
    Repeat these steps for other objects.