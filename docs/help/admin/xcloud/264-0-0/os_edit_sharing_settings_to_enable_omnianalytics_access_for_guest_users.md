---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df1d12ed0e9311e94e56bab95314ae666e4e6d3d38b288c0cbd8f65001c50ef7
title: Edit Sharing Settings to Enable OmniAnalytics Access for Guest Users (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_edit_sharing_settings_to_enable_omnianalytics_access_for_guest_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_edit_sharing_settings_to_enable_omnianalytics_access_for_guest_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a5963bd249c64f2defe50729339d9dec3836b723871914a1607a75a1ed82337
description: For the managed package runtime, to have read-only access to OmniAnalytics, guest users must have sharing settings in their profiles for the Vlocity Tracking Group, Vlocity Web Tracking Configuration, and Omni User Session objects.
products:
  - Omnistudio
release: "264"
---
# Edit Sharing Settings to Enable OmniAnalytics Access for Guest Users (Managed Package)

For the managed package runtime, to have read-only access to OmniAnalytics, guest users must have sharing settings in their profiles for the Vlocity Tracking Group, Vlocity Web Tracking Configuration, and Omni User Session objects.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to Setup.
    
    - In Lightning Experience, click the gear icon and select **Setup** from the menu.
    - In Salesforce Classic, click the user menu and select **Setup** from the menu.
2. In the **Quick Find** field, enter sharing, then click **Sharing Settings**.
3. From **Manage sharing settings for**, select **Vlocity Tracking Group**.
    
    1. Under Sharing Rules, click **New**.
    2. Enter a **Label** such as OmniAnalytics Guest Users.
    3. Select **Guest user access, based on criteria**.
    4. Under Criteria, set the **Field** to **Active**, the **Operator** to **equals**, and the **Value** to **True**.
    5. Set **Share with** to the name of a profile for guest users.
    6. Set the **Access Level** to **Read Only**.
    7. Click **Save**. You return to the Sharing Settings page.
4. From **Manage sharing settings for**, select **Vlocity Web Tracking Configuration**. Repeat the substeps of step 3, but enter a different **Label**.
5. From **Manage sharing settings for**, select **Omni User Session**.
    
    1. Under Sharing Rules, click **New**.
    2. Enter a **Label** such as OmniAnalytics Guest User Session.
    3. Select **Guest user access, based on criteria**.
    4. Under Criteria, set the **Field** to **Session Key**, the **Operator** to **not equal to**, and the **Value** to **NULL**.
    5. Set **Share with** to the name of a profile for guest users.
    6. Set the **Access Level** to **Read Only**.
    7. Click **Save**. You return to the Sharing Settings page.
6. Repeat steps 3 through 5 for each guest user profile that requires OmniAnalytics access.

What’s next: After you have enabled OmniAnalytics access, see the [Workflow to Configure Internal OmniAnalytics (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_to_configure_internal_omnianalytics.htm&release=264.0.0&type=5 "For the managed package runtime, Vlocity OmniAnalytics can track user interactions with Omniscripts and Flexcards without the use of a third-party tag manager.").