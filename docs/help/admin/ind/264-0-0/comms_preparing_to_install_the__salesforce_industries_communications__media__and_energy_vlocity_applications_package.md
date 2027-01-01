---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 289ea91e72b8db821624bf52cc93233e1bd37eead85826b1eceb67a59587d0fe
title: Preparing to Install the ​Salesforce Industries Communications, Media, and Energy Applications Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_preparing_to_install_the__salesforce_industries_communications__media__and_energy_vlocity_applications_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_preparing_to_install_the__salesforce_industries_communications__media__and_energy_vlocity_applications_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77ef15db504094927f18c15ea2e099144955f92130a1a418484f1ce979a65cea
description: Before installing the applications package for ​Salesforce Industries Communications, Media, and Energy you must complete the following pre-installation steps. These steps help to ensure the managed package deploys successfully.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Preparing to Install the ​Salesforce Industries Communications, Media, and Energy Applications Package

Before installing the applications package for ​Salesforce Industries Communications, Media, and Energy you must complete the following pre-installation steps. These steps help to ensure the managed package deploys successfully.

1. [Confirm system and Salesforce requirements](https://help.salesforce.com/s/articleView?id=ind.comms_confirming_system_and_salesforce_requirements.htm&release=264.0.0&type=5 "Before you can install or upgrade ​Salesforce Industries Communications, Media, and Energy (CME), you must ensure that your web browser and Salesforce version meet at least these minimum requirements.").
2. Ensure the Salesforce Recycle Bin is empty, and that your strategic backup plan that does not involve using the Recycle Bin.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)
    
    Important
    
    If the Recycle Bin is not empty, the package deployment may fail.
    
    - In _Salesforce Classic_, the Recycle Bin is typically located at the bottom of the navigation panel on the Home page.
        
        Click Recycle Bin, then click Empty your organization's recycle bin.
    - In _Salesforce Lightning_, you can use the App Launcher to find the Recycle Bin.
        
        Click Empty Org Recycle Bin.
        
        If you can not find the Recycle Bin in Lightning, switch to Classic to complete this step.
3. To enable Lightning Web Components, set up a domain for your Salesforce org, then deploy it to all users:
    
    - Log in to your Salesforce org.
    - From Setup, in the **Quick Find** box, enter My Domain.
    - Click **My Domain**.
    - Choose a domain to use, then click **Check Availability**.
    - Click **Register Domain**, then wait for an email that confirms your domain is registered and ready for testing.
    - Log back in to your new domain and return to **My Domain** in Setup.
    - Click **Deploy to Users**, then click **OK** to confirm.
4. Set up Content Deliveries:
    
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
    
    For more information, see [Set up Content Deliveries](https://help.salesforce.com/s/articleView?id=experience.content_delivery_about.htm&type=5&language=en_US).
5. Ensure Quotes are enabled:
    
    - From Setup, in the **Quick Find** box, enter Quotes.
    - Click **Quotes Settings** and click **Enable**.
    - Click all page layout checkboxes.
    - Click the Append to users' personal related list customization checkbox.
    - Click Save.
6. Enable Orders:
    
    - From Setup, in the **Quick Find** box, enter Order.
    - Click **Order Settings** and click **Enable**.
    - Click Save.
7. Enable Forecasts:
    
    - From Setup, in the **Quick Find** box, enter Forecasts.
    - Click **Forecast Settings** and click **Enable**.
8. Enable Scheduling:
    
    - From Setup, in the Quick Find box, enter Product Schedule.
    - Click **Product Schedules Settings**.
    - Select **Enable quantity scheduling** and **Enable for all products**.
    - Select **Enable revenue scheduling** and **Enable for all products**.
    - Click **Save**.
    
    **Enable for all products** is deselected in the UI when you return to **Product Schedules Settings** because it only affects new products.
9. Ensure Salesforce CRM Content is enabled:
    
    - From Setup, in the **Quick Find** box, enter Salesforce CRM.
    - Click Salesforce CRM Content and click Enable.
    - Click Save.
10. Ensure the email deliverability access level is set to All email.
    
    - From Setup, in the **Quick Find** box, enter deliverability.
    - Click Deliverability.
    - Set **Access level** to All email.
    - Click Save.
11. Ensure Enhanced Email is enabled.
    
    - From Setup, in the **Quick Find** box, enter Enhanced Email.
    - Click Enhanced Email.
    - Make sure Enhanced Email is enabled.
12. Ensure Libraries in Salesforce Files is enabled:
    
    - From Setup, in the **Quick Find** box, enter Salesforce Files.
    - Click General Settings.
    - Ensure there is a checkmark in the box beside **Libraries in Salesforce Files**. If not, click Edit, click the box, and click Save.
13. Enable Work Orders.
    
    - From **Setup**, in the **Quick Find** box, enter Field Service.
    - Click Field Service Settings. The Field Service Settings page appears.
    - Enable Work Orders.
14. Allow users to relate multiple contacts to tasks and events:
    
    - From Setup, in the **Quick Find** box, enter Activity.
    - Click Activity Settings.
    - Click Allow Users to Relate Multiple Contacts to Tasks and Events.
    - Ignore the Salesforce warning and click Submit.
    - Click Refresh and ensure the **Feature enabled** message appears. Wait for this confirmation because the package will fail to deploy if the feature is not enabled.
15. Allow users to relate a contact to multiple accounts.
    
    - From Setup, in the **Quick Find** box, enter Account Settings.
    - Click Account Settings.
    - Click Edit.
    - Click Allow users to relate a contact to multiple accounts.
    - Click Save.
16. Make data protection details available in records.
    
    - From Setup, enter Data Protection and Privacy in the **Quick Find** box, and then select Data Protection and Privacy.
    - Click Edit and select Make data protection details available in records.
    - Click Save.
    - Add the Individual field to Lead, Contact, or Person Account page layouts.
17. Verify that Advanced Currency Management is disabled.
    
    From Setup, in the **Quick Find** box, enter Manage Currencies.
    
    - If you cannot find Manage Currencies, then Advanced Currency Management is disabled and you can go to the next step.
    - If you find Manage Currencies and Advanced Currency Management is enabled, then disable it.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    You can enable Advanced Currency Management after the installation is complete.
    
    See also [Enabling or Disabling Advanced Currency Management](https://help.salesforce.com/s/articleView?id=sales.administration_enable_advanced_currency_management.htm&type=5&language=en_US) in Salesforce Help.
18. Verify that the New Order Save Behavior is disabled. Otherwise, your CME package won't install. For more information about the update, see [Order Save Behavior Update](https://help.salesforce.com/s/articleView?id=000354241&type=1&language=en_US).
    1. From **Setup**, in the Quick Find box, enter Release Updates, and then select **Release Updates**.
    2. In the Needs Action page, go to the Enable New Order Save Behavior box, and then click **Get Started**.
    3. If the step-by-step guide shows a **Disable Test Run button**, click it. If you see an **Enable Test Run** button, the New Order Save Behavior is already disabled and you can proceed with package installation.