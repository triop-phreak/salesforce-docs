---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 631744a981d789269a986ac22fff1f6e4b7dc5405e8917a7c5ad4ec3b68b4fd5
title: Post Deployment Steps for Utility Self Service Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_t_post_migration_on_target_org_299820.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_t_post_migration_on_target_org_299820.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a19a23e5948663163d1cfb8b07f045a59fbc07e7fdaa700b602827fff912dfa6
description: After downloading and deploying the Utility Self Service Portal static resources and assigning permission sets, complete these post-deployment steps.
products:
  - Energy and Utilities
release: "264"
---
# Post Deployment Steps for Utility Self Service Portal

After downloading and deploying the Utility Self Service Portal static resources and assigning permission sets, complete these post-deployment steps.

Before you begin, ensure that you have assigned permission sets to your users. See [Configure Permissions for Utility Self Service Portal Users](https://help.salesforce.com/s/articleView?id=ind.energy_t_personas_and_permission_sets_for_utility_self_serveportal_300019.htm&release=264.0.0&type=5 "Service administrators, and prospective and current utility customers are common types of Utility Self Service Portal users. Learn more about the recommended permissions for these users.")

## Configure Digital Experience Site

Configure the digital experience site that the end user uses to access the portal.

To launch the Digital Experience site as an end user, follow these steps:

1. To go to the Setup Home page, click the gear icon labeled **Setup** and then click**Setup**.
2. To set the correct Cross-Origin Resource Sharing (CORS) URL, follow these steps:
    1. In the Quick Find box, search for Trusted URL and select **Trusted URLs**.
    2. Click **Edit** beside the listed URL. The URL has the format https://<WrongNameSpace>.livepreview.salesforce-communities.com.
        
        If the site does not exist, create a new site with the API Name set to ssp\_trusted\_site, the URL set to the format https://<NameSpace>.livepreview.salesforce-communities.com, **frame-src** selected, and **img-src** selected.
    3. Copy the namespace before .lightning.force.com from the address bar of your org and paste it in Origin URL Pattern before .livepreview.salesforce-communities.com. The address bar of your org has the format https://<CorrectNameSpace>.lightning.force.com.![Namespace in the URL.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/ssp_chat_setup_cors.png)
    4. Save your changes.
3. To set the correct URL as a trusted site, follow these steps:
    1. In the Quick Find box, search for ​CSP​​, and select ​**CSP Trusted Sites**​​.
    2. Click ​**Edit**​ beside the listed URL. The URL has the format ​https://<WrongNameSpace>.livepreview.salesforce-communities.com​​.
    3. Copy the namespace in the address bar of your org. It has the format ​https://<CorrectNameSpace>.lightning.force.com​​.
    4. Save your changes.
4. To allow the chat URL to work in the portal, follow these steps:
    1. In the Quick Find box, search for ​All Sites​​, and select **​All Sites**​​.
    2. Click ​**Builder**​ beside the ​**Self Service Portal​​**.
    3. Click ![Settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/ssp_settings_cog_icon.png)​​​​​​.
    4. Click ​**Security and Privacy​​**.
    5. Under ​**CSP Errors**​​, click ​**Allow URL**​​ for any Chat URLs that are displayed.

## Update Terms and Conditions

You can edit the terms and conditions URL displayed during the sign up and login pages to guide the customer to your company's legal terms and conditions. The terms and conditions include legal agreements and disclaimers that your company declares to customers who use the Utility Self Service Portal to manage their accounts.

1. Update the terms and conditions link in the sfiEnergySelfServiceSignUp FlexCard.
    1. In the App Launcher, search for Flexcards, and click **OmniStudio FlexCards.**
    2. In the Find in page box, enter the name of the FlexCard you want to customize. For example, enter sfiEnergySelfServiceSignUp.
    3. Select the active version of the card, then click **Deactivate**.
    4. Click the Terms and Conditions element.
    5. In the Action section, in URL, enter the link that you use to display terms and conditions.
    6. Save your changes and activate the FlexCard.
2. Update the View Details link in the sfiEnergySelfServicePremisePaymentCard FlexCard.
    1. In the App Launcher, search for Flexcards, and click **OmniStudio FlexCards.**
    2. In the Find in page box, enter the name of the FlexCard you want to customize. For example, enter sfiEnergySelfServicePremisePaymentCard.
    3. Select the active version of the card, then click **Deactivate**.
    4. Click the View Details element.
    5. In the Action section, in URL, enter the link that you use to display the payment details.
    6. Save your changes and activate the FlexCard.
3. Update the Eligible Zip Codes link and the Approved vendors in the EnergyUtilitiesProgramsDetailsForOneProgram FlexCard.
    1. In the App Launcher, search for Flexcards, and click **OmniStudio FlexCards.**
    2. In the Find in page box, enter the name of the FlexCard you want to customize. For example, enter EnergyUtilitiesProgramsDetailsForOneProgram.
    3. Select the active version of the card, then click **Deactivate**.
    4. Click the Eligible Zip Codes element.
    5. In the Action section, in URL, enter the link that you use to display the eligible ZIP codes of the program.
    6. Click the Approved Vendors element.
    7. In the Action section, in URL, enter the link that you use to display the list of the approved vendors.
    8. Save your changes and activate the FlexCard.
4. From **Setup**, enter All Sites in the **Quick Find** box, then select **All Sites**.
5. In the All Sites window, click **Builder** next to **Self Service Portal**.
6. Click ![Page Structure icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/page_structure_icon.png) and click **sfiEnergySelfServiceSignUp**.
7. Expand the Active State of the card.
8. Expand the Action Section of the **Terms and Conditions** element.
9. In **URL**, add the correct link that your company uses for displaying terms and conditions.
10. In VPLExpress metadata, update the **SelfServiceUserNameSuffix** field to your company’s website. Example: @salesforcekenton.com.
11. Save your changes.

## Publish Digital Experience Site Settings for Utility Self Service Portal

Configure the digital experience site settings to publish custom components that are required to customize the portal according to your company's requirements.

Republish the Digital Experience Site to activate the components in the community portal. As you cannot republish the site without making any changes, you can delete and add the same component to the site before publishing it.

1. Go to **Setup**.
2. In the Quick Find box, search for All Sites.
    
    - In the All Sites window, click **Builder** next to **Self Service Portal**
    - Scroll down and select the **sfiEnergySelfServiceFooter**.
    - On the **sfiEnergySelfServiceFooter** popup, click **Delete** in the **Action** menu.
    - Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/component_icon.png) and search **sfiEnergySelfServiceFooter**.
    - Drag **sfiEnergySelfServiceFooter** to the bottom of the screen.
3. Click **Publish**.

## Create User for Testing the Utility Self Service Portal

Create a user account to test the login and sign up process of the Utility Self Serve Portal.

1. To set the Social Security Number (SSN) of the test account, follow these steps
    
    - From **App Launcher**, click **Contacts**.
    - Search for James Rawlings.
    - In the Details tab, enter the SSN 123456789.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)
        
        Note
        
        If the **SSN** field is not visible, switch to Salesforce Classic and click **Edit Layout**. To know more about editing page layout, see [Customize Page Layouts with the Original Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcustomize_ple.htm&type=5&language=en_US).
    - Save your changes.
2. To disable the **James Rawlings** account, follow these steps:
    1. In the top right corner dropdown of the Contact card, select **Disable Customer User**.
        
        ![Disabling the test account in Salesforce Classic](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/energy_utilities/images/ssp_troubleshooting_contact_disable.png)
    2. Save your changes.
3. To view the sign-up page, in the Quick Find box, search for All Sites.
    
    - Copy the URL beside the Self Serve Portal. For example, the URL is in the following format: https://<domain name>.my.site.com/service.
    - Open an incognito browser window and paste the link in the address bar.
    - Append /s/login/SelfRegister to the link in the address bar.
    - Press Enter.
    
    The sign-up page is displayed.
4. In the sign-up page, enter these details to create the test account. The test account is a contact in an existing default Account named **Billy Bing** in the org.
    
    - **Account Number**: 565758
    - **First Name**: James
    - **Last Name**: Rawlings
    - **SSN**: 6789
    - In **Email**, enter your email address.
    - **Create Username**: ssp123
5. Select the **I agree to the Terms and Conditions** checkbox, then click **Sign Up**.
6. To log in to your Digital Experience site with a test user account, follow these steps: ​
    1. In the Quick Find box, search for ​All Sites​​, and select ​**All Sites**​​.
    2. Copy the URL adjacent to ​**Self Service Portal**​​​​.
    3. Open a private browser window and paste the link in the address bar.
    4. Append ​s/login/​ to the link in the address bar, then press ​**Enter**​​.