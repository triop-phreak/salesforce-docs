---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90ca30ad4d4405208e1536d5966ed8a92f1f84b97f0337c51635ab88d59b0b2e
title: Pre-Upgrade Steps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_pre_upgrade_steps_126791.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_pre_upgrade_steps_126791.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 167348e99c603938739729f0c254442ca8c7291507f56ae283613afc805e883e
description: Perform the steps in this section to complete pre-upgrade tasks for Industries CME before you install the managed package.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Pre-Upgrade Steps

Perform the steps in this section to complete pre-upgrade tasks for Industries CME before you install the managed package.

1. Find and note the package versions currently installed in your org so you can reference these versions during the Upgrade Steps:
    
    - From Setup, in the **Quick Find** box, enter Installed Packages.
    - Click Installed Packages.
    - On the Installed Packages page, look for the Version Number of the following packages.
        
        - Vlocity CMT
        - Vlocity Installation CMT
    
    The CME managed package cannot be uninstalled. Vlocity maintains a fix-forward methodology when resolving packaging issues and bugs.
2. Log off all orgs except the org where you are performing the installation. Make sure you are logged into only one environment and that you do not deploy the managed package to the wrong environment.
    
    Verify the correct environment.
    
    - Copy the tail of the package URL. If the package link is: `https://login.salesforce.com/packaging/installPackage.apexp?p0=xxxxxxxxxxxxxxx`, the tail of the URL would be `/packaging/installPackage.apexp?p0=xxxxxxxxxxxxxxx`.
    - Check the URL tail to ensure the package and the package ID are correct.
    
    Alternatively, if you are logged out of all other environments, click the installation URL for the major release package in the release summary table below.
3. Ensure the Salesforce Recycle Bin is empty, and that your strategic backup plan that does not involve using the Recycle Bin.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)
    
    Important
    
    If the Salesforce Recycle Bin is not empty, the package deployment may fail.
    
    - In _Salesforce Classic_, the Recycle Bin is typically located at the bottom of the navigation panel on the Home page.
        
        Click Recycle Bin, then click Empty your organization's recycle bin.
    - In _Salesforce Lightning_, you can use the App Launcher to find the Recycle Bin.
        
        Click Empty Org Recycle Bin.
        
        If you can not find the Recycle Bin in Lightning, switch to Classic to complete this step.
4. Ensure you have created a domain to enable Lightning Web Components. If not, then enable Lightning Web Components by setting up a domain for your Salesforce org and deploying it to all users:
    
    - Log in to your Salesforce org.
    - From Setup, in the Quick Find box, enter My Domain.
    - Click **My Domain**.
    - Choose a domain to use, then click **Check Availability**.
    - Click **Register Domain**, then wait for an email that confirms your domain is registered and ready for testing.
    - Return to My Domain in Setup. and click Log in.
    - Click **Deploy to Users**, then click **OK** to confirm.
5. Verify that Advanced Currency Management is disabled.
    
    From Setup, in the **Quick Find** box, enter Manage Currencies.
    
    - If you cannot find Manage Currencies, then Advanced Currency Management is disabled and you can go to the next step.
    - If you find Manage Currencies and Advanced Currency Management is enabled, then disable it.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    You can enable Advanced Currency Management after the installation is complete.
    
    See also [Enabling or Disabling Advanced Currency Management](https://help.salesforce.com/s/articleView?id=sales.administration_enable_advanced_currency_management.htm&type=5&language=en_US) in Salesforce Help.
6. Ensure that Deliverability is set to All Email:
    
    - From Setup, in the **Quick Find** box, enter Deliverability.
    - Click Deliverability.
    - Click the dropdown for **Access level** and set to All Email.
    - Click Save.
7. Ensure Enhanced Email is enabled:
    
    - From Setup, in the **Quick Find** box, enter Enhanced Email.
    - Click Enhanced Email.
    - Make sure **Enhanced Email** is enabled.
8. Set up Content Deliveries:
    
    - From Setup, in the **Quick Find** box, enter content deliveries and public links.
    - Click Content Deliveries and Public Links.
    - Click Content Deliveries feature can be enabled for users.
    - Click Public Links can be enabled for users (Requires Content Deliveries).
    - Click Content Deliveries and Public Links can be enabled to let communities users share files managed by libraries (Requires Content Deliveries).
    - Choose a default option for content-delivery passwords:
        
        - **Password protection is optional and defaults to OFF**—If this option is selected, users can choose to require a password when they create a content delivery, but the Require Password to Access Content field on the create-delivery wizard is not selected by default.
        - **Password protection is optional and defaults to ON**—If this option is selected, the Require Password to Access Content field on the create delivery wizard is selected by default. Users can deselect the option if they don’t want to require a password.
        - **Password protection is required**—If this option is selected, a password is generated each time a content delivery is created. Users cannot opt out of the password requirement.
    - Click Save.
    
    For more information, see [Set up Content Deliveries](https://help.salesforce.com/s/articleView?id=sf.content_delivery_about.htm&language=en_US).
9. Enable Orders:
    
    - From Setup, in the **Quick Find** box, enter Order.
    - Click **Order Settings** and click **Enable**.
    - Click Save.
10. Enable Work Orders:
    
    - From **Setup**, in the **Quick Find** box, enter Field Service.
    - Click Field Service Settings.
    - Enable **Work Orders**.
11. Ensure Salesforce CRM Content is enabled:
    
    - From Setup, in the **Quick Find** box, enter Salesforce CRM.
    - Click Salesforce CRM Content and click Enable.
    - Click Save.
12. Ensure Scheduling is enabled:
    
    - From Setup, in the Quick Find box, enter Product Schedule.
    - Click **Product Schedules Settings**.
    - Select **Enable quantity scheduling** and **Enable for all products**.
    - Select **Enable revenue scheduling** and **Enable for all products**.
    - Click Save.
    
    **Enable for all products** is deselected in the UI when you return to **Product Schedules Settings** because it only affects new products.
13. Ensure Libraries in Salesforce Files is enabled:
    
    - From Setup, in the **Quick Find** box, enter Salesforce Files.
    - Click General Settings.
    - Ensure there is a checkmark in the box beside **Libraries in Salesforce Files**. If not, click Edit, click the box, and click Save.
14. Ensure Forecasts are enabled:
    
    - From Setup, in the Quick Find box, enter Forecasts.
    - Click Forecasts and click Enable.
    - Click Save.
15. Allow users to relate multiple contacts to tasks and events:
    
    - From Setup, in the **Quick Find** box, enter Activity.
    - Click Activity Settings.
    - Click Allow Users to Relate Multiple Contacts to Tasks and Events.
    - Ignore the Salesforce warning and click Submit.
    - Click Refresh and ensure the **Feature enabled** message appears. Wait for this confirmation because the package will fail to deploy if the feature is not enabled.
16. Allow users to relate a contact to multiple accounts:
    
    - From Setup, in the **Quick Find** box, enter Account Settings.
    - Click Account Settings.
    - Click Edit.
    - Click Allow users to relate a contact to multiple accounts.
    - lgnore the Salesforce warning and click Save.
17. Make data protection details available in records:
    
    - From Setup, enter Data Protection and Privacy in the **Quick Find** box, and then select Data Protection and Privacy.
    - Click Edit and select Make data protection details available in records.
    - Click Save.
    - Add the Individual field to Lead, Contact, or Person Account page layouts.
18. Delete the tab name of any custom Vlocity tabs that already exist in the managed package, especially Pricing Variable (PricingVariable\_\_c), Price List (PriceList\_\_c), and Promotion (Promotion\_\_c). Do not delete the actual object. The tabs in the managed package will replace the custom tabs once the deployment is complete.
    
    - From **Setup**, in the **Quick Find** box, enter **Tabs**.
    - Click **Tabs**. The Custom Tabs page appears.
    - In the **Custom Object Tabs** section, look for any custom tabs names, which typically start with **Vlocity**, and delete them.
19. If your org uses Shield Platform Encryption, disable encryption on the **Opportunity Name** field.
    
    - From Setup, in the **Quick Find** box, enter Encryption Policy.
    - Click **Encrypt Fields**.
    - Click **Edit**.
    - Under the Opportunity object, deselect **Opportunity Name** and click **Save**.