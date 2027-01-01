---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7585e58b17d84404fff6b7c81fa0243a4d9d3e2042fb1dd4ddf6ab8d9c069f8a
title: Pre-Upgrade Steps for Winter '26
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cme_pre_upgrade_steps_for_winter_26.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cme_pre_upgrade_steps_for_winter_26.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 005febc36809c9889682a142ca3a7295d1adc6b0c48a6e60381e81ddbce2f164
description: Perform the steps in this section to complete pre-upgrade tasks for Industries CME before you install the managed package.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Pre-Upgrade Steps for Winter '26

Perform the steps in this section to complete pre-upgrade tasks for Industries CME before you install the managed package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d82278e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d82278e69 ">To upgrade the CME Applications package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d82278e69 "><a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_admin_all_250846.htm&amp;type=5&amp;language=en_US" target="_blank"><u>All CPQ Admin permissions </u></a></td>

          </tr>
        </tbody>
      </table>

1. Find and note the package versions currently installed in your org so you can reference these versions during the Upgrade Steps:
    
    1. From Setup, in the **Quick Find** box, enter Installed Packages.
    2. Click Installed Packages.
    3. On the Installed Packages page, look for the Version Number of the following packages.
        
        - Vlocity CMT
        - Vlocity Installation CMT
    
    The CME managed package cannot be uninstalled. Salesforce Industries maintains a fix-forward methodology when resolving packaging issues and bugs.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note If you are upgrading from a version earlier than 242.14, then first upgrade to 242.14. After the upgrade is complete, you can upgrade to the Summer 23' (244) package.
2. Log off all orgs except the org where you are performing the installation. Make sure you are logged into only one environment and that you do not deploy the managed package to the wrong environment. Verify the correct environment.
    
    1. Copy the tail of the package URL. If the package link is: `https://login.salesforce.com/packaging/installPackage.apexp?p0=xxxxxxxxxxxxxxx`, the tail of the URL would be `/packaging/installPackage.apexp?p0=xxxxxxxxxxxxxxx`.
    2. Check the URL tail to ensure the package and the package ID are correct.
    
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
    1. Log in to your Salesforce org.
    2. From Setup, in the Quick Find box, enter My Domain.
    3. Click **My Domain**.
    4. Choose a domain to use, then click **Check Availability**.
    5. Click **Register Domain**, then wait for an email that confirms your domain is registered and ready for testing.
    6. Return to My Domain in Setup. and click Log in.
    7. Click **Deploy to Users**, and click **OK** to confirm.
5. Verify that Advanced Currency Management is disabled.
    
    From Setup, in the **Quick Find** box, enter Manage Currencies.
    
    - If you cannot find Manage Currencies, then Advanced Currency Management is disabled and you can go to the next step.
    - If you find Manage Currencies and Advanced Currency Management is enabled, then disable it.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    You can enable Advanced Currency Management after the installation is complete.
    
    See also [Enable or Disable Advanced Currency Management](https://help.salesforce.com/s/articleView?id=sales.administration_enable_advanced_currency_management.htm&language=en_US) in Salesforce Help.
6. Ensure that Deliverability is set to All Email:
    1. From Setup, in the **Quick Find** box, enter Deliverability.
    2. Click Deliverability.
    3. Click the dropdown for **Access level** and set to All Email.
    4. Click Save.
7. Ensure Enhanced Email is enabled:
    1. From Setup, in the **Quick Find** box, enter Enhanced Email.
    2. Click Enhanced Email.
    3. Make sure **Enhanced Email** is enabled.
8. Set up Content Deliveries:
    1. From Setup, in the **Quick Find** box, enter content deliveries and public links.
    2. Click Content Deliveries and Public Links.
    3. Click Content Deliveries feature can be enabled for users.
    4. Click Public Links can be enabled for users (Requires Content Deliveries).
    5. Click Content Deliveries and Public Links can be enabled to let communities users share files managed by libraries (Requires Content Deliveries).
    6. Choose a default option for content-delivery passwords:
        
        - **Password protection is optional and defaults to OFF**—If this option is selected, users can choose to require a password when they create a content delivery, but the Require Password to Access Content field on the create-delivery wizard is not selected by default.
        - **Password protection is optional and defaults to ON**—If this option is selected, the Require Password to Access Content field on the create delivery wizard is selected by default. Users can deselect the option if they don’t want to require a password.
        - **Password protection is required**—If this option is selected, a password is generated each time a content delivery is created. Users cannot opt out of the password requirement.
        
        For more information, see [Set up Content Deliveries](https://help.salesforce.com/s/articleView?id=experience.content_delivery_about.htm&language=en_US).
9. Enable Orders:
    1. From Setup, in the **Quick Find** box, enter Order.
    2. Click **Order Settings** and click **Enable**.
    3. Click Save.
10. Enable Work Orders:
    1. From **Setup**, in the **Quick Find** box, enter Field Service.
    2. Click Field Service Settings.
    3. Enable **Work Orders**.
11. Ensure Salesforce CRM Content is enabled:
    1. From Setup, in the **Quick Find** box, enter Salesforce CRM.
    2. Click Salesforce CRM Content and click Enable.
    3. Click Save.
12. Ensure Scheduling is enabled:
    
    1. From Setup, in the Quick Find box, enter Product Schedule.
    2. Click **Product Schedules Settings**.
    3. Select **Enable quantity scheduling** and **Enable for all products**.
    4. Select **Enable revenue scheduling** and **Enable for all products**.
    5. Click Save.
    
    **Enable for all products** is deselected in the UI when you return to **Product Schedules Settings** because it only affects new products.
13. Ensure Libraries in Salesforce Files is enabled:
    1. From Setup, in the **Quick Find** box, enter Salesforce Files.
    2. Click General Settings.
    3. Ensure there is a checkmark in the box beside **Libraries in Salesforce Files**. If not, click Edit, click the box, and click Save.
14. Ensure Forecasts are enabled:
    1. From Setup, in the Quick Find box, enter Forecasts.
    2. Click Forecasts and click Enable.
    3. Click Save.
15. Allow users to relate multiple contacts to tasks and events:
    1. From Setup, in the **Quick Find** box, enter Activity.
    2. Click Activity Settings.
    3. Click Allow Users to Relate Multiple Contacts to Tasks and Events.
    4. Ignore the Salesforce warning and click Submit.
    5. Click Refresh and ensure the **Feature enabled** message appears. Wait for this confirmation because the package will fail to deploy if the feature is not enabled.
16. Allow users to relate a contact to multiple accounts:
    1. From Setup, in the **Quick Find** box, enter Account Settings.
    2. Click Account Settings.
    3. Click Edit.
    4. Click Allow users to relate a contact to multiple accounts.
    5. lgnore the Salesforce warning and click Save.
17. Make data protection details available in records:
    1. From Setup, enter Data Protection and Privacy in the **Quick Find** box, and then select Data Protection and Privacy.
    2. Click Edit and select Make data protection details available in records.
    3. Click Save.
    4. Add the Individual field to Lead, Contact, or Person Account page layouts.
18. Evaluate the New Order Save Behavior based on your specific requirements, and choose whether to enable or disable the setting. For more details, see [New Order Save Behavior](https://help.salesforce.com/s/articleView?id=sales.new_order_save_behavior_intro.htm&language=en_US). If the behavior doesn't work for your use cases, then disable the New Order Save Behavior ensure your CME package installs correctly. For more details, see [Order Save Behavior Update](https://help.salesforce.com/s/articleView?id=sales.new_order_save_behavior_setup.htm&language=en_US).
    1. From **Setup**, in the Quick Find box, enter Release Updates, and then select **Release Updates**.
    2. In the Needs Action page, go to the Enable New Order Save Behavior box, and then click **Get Started**.
    3. If the step-by-step guide shows a **Disable Test Run button**, click it. If you see an **Enable Test Run** button, the New Order Save Behavior is already disabled and you can proceed with package installation.