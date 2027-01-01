---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22fb86cbbede6fc242d86fc78d6f753acbbd655c3407c266c567502da8e032b0
title: Upgrading the Vlocity Applications Package for Earlier Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_upgrading_the_vlocity_applications_package_for_earlier_releases_126387.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_upgrading_the_vlocity_applications_package_for_earlier_releases_126387.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb979c734b1d59d7b39ebf130312be36d657c060f4cd627446a8fef497e9e5ce
description: You must install the Vlocity Applications package to upgrade to the latest generally available (GA) release for an existing sandbox or production org.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Upgrading the Vlocity Applications Package for Earlier Releases

You must install the Vlocity Applications package to upgrade to the latest generally available (GA) release for an existing sandbox or production org.

For Order Management Plus customers, part of upgrade planning requires a discussion between the customer, Engineering, and Services and Support to determine what package to upgrade to and to ensure all required fixes on the current release are implemented in the target release.

The topics for upgrading CME Winter '20 and later releases include pre-upgrade instructions, but for CME Fall '19 and earlier releases, follow these pre-upgrade instructions before performing the post-upgrade steps.

1. Find and note the package versions currently installed in your org so you can reference these versions during the upgrade steps:
    
    - From Setup, in the **Quick Find** box, enter Installed Packages.
    - Click Installed Packages.
    - On the Installed Packages page, look for the Version Number of the following packages.
        
        - Vlocity CMT
        - Vlocity Installation CMT
    
    The CME managed package cannot be uninstalled. Vlocity maintains a fix-forward methodology when resolving packaging issues and bugs.
2. Log off all orgs except the org where you are performing the installation. Make sure you are logged into only one environment and that you do not deploy the managed package to the wrong environment.
    
    Verify the correct environment:
    
    - Copy the tail of the package URL. For example, if the package link is: `https://login.salesforce.com/packaging/installPackage.apexp?p0=xxxxxxxxxxxxxxx`, the tail of the URL would be **/packaging/installPackage.apexp?p0=xxxxxxxxxxxxxxx**.
    - Check the URL tail to ensure the package along with the package ID, for example, xxxxxxxxxxxxxxx, is correct.
    
    Alternatively, if you are logged out of all other environments, click the installation URL for the major release package in the CME [release summary table](https://help.salesforce.com/s/articleView?id=ind.comms_industries_communications__media_and_energy_release_summary.htm&release=264.0.0&type=5 "This topic lists the release information for the latest ​Communications, Media, and Energy & Utilities (CME) managed package. Before installing the current CME managed package, see the installation instructions and make sure you follow the installation path. If you’re looking for installation links for previous versions, contact Salesforce Customer Support for help.").
3. Ensure the Salesforce Recycle Bin is empty, and that your strategic backup plan that does not involve using the Recycle Bin.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)
    
    Important
    
    If the Salesforce Recycle Bin is not empty, the package deployment may fail.
    
    - In _Salesforce Classic_, the Recycle Bin is typically located at the bottom of the navigation panel on the Home page.
        
        Click Recycle Bin, then click Empty your organization's recycle bin.
    - In _Salesforce Lightning_, you can use the App Launcher to find the Recycle Bin.
        
        Click Empty Org Recycle Bin.
        
        If you can not find the Recycle Bin in Lightning, switch to Classic to complete this step.
4. Ensure you have created a domain to enable Lightning Web Components. If not, then enable Lightning Web Components by setting up a domain for your Salesforce org and deploying it to all users:
    
    - Log in to your Salesforce org.
    - From Setup, in the **Quick Find** box, enter My Domain.
    - Click My Domain.
    - Choose a domain to use, then click Check Availability.
    - Click Register Domain, then wait for an email that confirms your domain is registered and ready for testing.
    - Return to **My Domain** in Setup. and click Log in.
    - Click Deploy to Users, then click OK to confirm.
5. Verify that Advanced Currency Management is disabled.
    
    From Setup, in the Quick Find box, enter Manage Currencies.
    
    - If you cannot find Manage Currencies, then Advanced Currency Management is disabled and you can go to the next step.
    - If you find Manage Currencies and Advanced Currency Management is enabled, then disable it.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    You can enable Advanced Currency Management after the installation is complete.
    
    See also [Enabling or Disabling Advanced Currency Management](https://help.salesforce.com/s/articleView?id=sf.administration_enable_advanced_currency_management.htm&language=en_US) in Salesforce Help.
6. Ensure that Deliverability is set to All Email:
    
    - From Setup, in the **Quick Find** box, enter Deliverability.
    - Click Deliverability.
    - Click Save.
7. Ensure Enhanced Email is enabled:
    
    - From Setup, in the **Quick Find** box, enter Enhanced Email.
    - Click Enhanced Email.
    - Make sure **Enhanced Email** is enabled.
8. Set up Content Deliveries:
    
    - From Setup, in the **Quick Find** box, enter content deliveries and public links.
    - Click Content Deliveries and Public Links.
    - Click Content Deliveries feature can be enabled for users.
    - Click Public Links can be enabled for users (Requires Content Deliveries).
    - Click Content Deliveries and Public Links can be enabled to let communities users share files managed by libraries (Requires Content Deliveries).
    - Choose a default option for content-delivery passwords:
        
        - Password protection is optional and defaults to OFF—If this option is selected, users can choose to require a password when they create a content delivery, but the Require Password to Access Content field on the create-delivery wizard is not selected by default.
        - Password protection is optional and defaults to ON—If this option is selected, the Require Password to Access Content field on the create delivery wizard is selected by default. Users can deselect the option if they don’t want to require a password.
        - Password protection is required—If this option is selected, a password is generated each time a content delivery is created. Users cannot opt-out of the password requirement.
    - Click Save.
    
    For more information, see [Set up Content Deliveries](https://help.salesforce.com/s/articleView?id=sf.content_delivery_about.htm&language=en_US).
9. Enable Orders:
    
    - From Setup, in the **Quick Find** box, enter Order.
    - Click Order Settings and click Enable.
    - Click Save.
10. Enable Work Orders:
    
    - From Setup, in the **Quick Find** box, enter Field Service.
    - Click Field Service Settings.
    - Enable Work Orders.
11. Ensure Salesforce CRM Content is enabled:
    
    - From Setup, in the **Quick Find** box, enter Salesforce CRM.
    - Click Salesforce CRM Content and click Enable.
    - Click Save.
12. Ensure Scheduling is enabled:
    
    - From Setup, in the **Quick Find** box, enter Product Schedule.
    - Click Product Schedules Settings.
    - Select Enable quantity scheduling and Enable for all products.
    - Select Enable revenue scheduling and Enable for all products.
    - Click Save.
    
    Enable for all products is deselected in the UI when you return to Product Schedules Settings because it only affects new products.
13. Allow users to relate multiple contacts to tasks and events:
    
    - From Setup, in the **Quick Find** box, enter Activity.
    - Click Activity Settings.
    - Click Allow Users to Relate Multiple Contacts to Tasks and Events.
    - Ignore the Salesforce warning and click Submit.
    - Click Refresh and ensure the **Feature enabled** message appears. Wait for this confirmation because the package will fail to deploy if the feature is not enabled.
14. Allow users to relate a contact to multiple accounts:
    
    - From Setup, in the **Quick Find** box, enter Account Settings.
    - Click Account Settings.
    - Click Edit.
    - Click Allow users to relate a contact to multiple accounts.
    - lgnore the Salesforce warning and click Save.
15. Delete the tab name of any custom Vlocity tabs that already exist in the managed package, especially Pricing Variable (PricingVariable\_\_c), Price List (PriceList\_\_c), and Promotion (Promotion\_\_c). Do not delete the actual object. The tabs in the managed package will replace the custom tabs once the deployment is complete.
    
    - From **Setup**, in the **Quick Find** box, enter **Tabs**.
    - Click **Tabs**. The Custom Tabs page appears.
    - In the **Custom Object Tabs** section, look for any custom tabs names, which typically start with **Vlocity**, and delete them.
16. Go to the [​Salesforce Industries Communications, Media, and Energy Release Summary](https://help.salesforce.com/s/articleView?id=ind.comms_industries_communications__media_and_energy_release_summary.htm&release=264.0.0&type=5 "This topic lists the release information for the latest ​Communications, Media, and Energy & Utilities (CME) managed package. Before installing the current CME managed package, see the installation instructions and make sure you follow the installation path. If you’re looking for installation links for previous versions, contact Salesforce Customer Support for help.") and click the installation URL for the release package.
    
    You can also open the org you are upgrading in a new incognito window in your browser. In Google Chrome, the command is File → New Incognito Window. This ensures that the upgrade process won’t interfere with other Salesforce orgs that you might have open in other browser windows.
    
    You can also right-click the Installation URL, select Copy link address from the context menu, and paste the bolded portion of the URL containing the package ID as shown in the example below after the domain name in your URL, replacing the rest of your URL.
    
    https://login.salesforce.com/packaging/installPackage.apexp?p0=04t1J000000mAMe
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    Before you install the package, make sure you have selected the correct product.
17. Select a Salesforce install option. Salesforce recommends **Install for All Users**.
    
    ![CME install options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/install_all_users.png)
18. If you selected **Install for Specific Profiles**, scroll down to the Select Specific Profiles section. Next to the user profiles that should have access to Vlocity Applications, change **No Access** to **Full Access**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)
    
    Important
    
    This step maps Vlocity preconfigured profiles to your existing profiles. Mapping profiles grants additive access to the new Vlocity objects, page layouts, record types, and fields—it does not overwrite any existing access on your existing profiles. If you skip this step, you must manually configure your profiles. There is no post-install option to apply Vlocity profiles; it must be done at this stage of installation.
    
    If you chose the wrong install setting, wait for the package installation to complete, then install the same package again using the correct install setting. When prompted to select Profiles, you will have the opportunity to set these manually again. Salesforce recommends installing for All Profiles and limiting Profile access post-upgrade.
19. Click **Upgrade**.
20. If you see the Approve Third Party Access window, select the option to grant access and click **Continue**.
    
    CME packages are large and take longer to install than Salesforce's timeout window allows.
21. Click Done.
    
    When the Vlocity installation is finished, you will receive an email informing you that the upgrade was successful.
    
    You can check the progress of your deployment:
    
    - Click Setup.
    - Type Environments in the **Quick Find** field.
    - From the search results, click Deployment Status.
        
        ![Deployment Status page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/cmt_deploystatus.png)
    
    Once the deployment is complete, the status turns green. A few moments after the status turns green, the version number updates and an email arrives, informing you that the upgrade was successful.
22. Go to Post-Upgrade Steps for [CMEPost-Upgrade Steps for Earlier Releases of ​Salesforce Industries Communications, Media, and Energy](https://help.salesforce.com/s/articleView?id=ind.comms_t_post_upgrade_steps_for_earlier_releases_ofsalesforceindustries_communicationsmediaand_energy_126768.htm&release=264.0.0&type=5 "This guide includes post-upgrade instructions for earlier releases of Salesforce Industries Communications, Media, and Energy (CME)."), for [Order ManagementPost-Upgrade Steps for Earlier Releases of Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_post_upgrade_steps_for_earlier_releases_of_vlocity_order_management_139571.htm&release=264.0.0&type=5 "This guide includes post-upgrade instructions for earlier releases of Industries Order Management."), and for Contract Lifecycle ManagementPost-Upgrade Steps for Contract Lifecycle Management for ​Salesforce Industries Communications, Media, and Energy for Earlier Releases.