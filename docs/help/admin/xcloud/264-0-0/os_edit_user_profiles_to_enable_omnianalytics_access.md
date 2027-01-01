---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77f240c49f6000132661db9ca620546dcd15f3ca0da5c7fa5c443edbad46b598
title: Edit User Profiles to Enable OmniAnalytics Access (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_edit_user_profiles_to_enable_omnianalytics_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_edit_user_profiles_to_enable_omnianalytics_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad4e048883af39979fa67119d6ba6a0e348acc1e9f0e4d21a255042a38f5ee79
description: For the managed package runtime, in the Salesforce Winter '21 release, a critical update enforces user profile restrictions for Apex classes that Aura and Lightning Web Components use. To configure OmniAnalytics, users must have permission in their profiles or permission sets to access the FetchStaticResourceUrl and OmniAnalyticsController Apex classes.
products:
  - Omnistudio
release: "264"
---
# Edit User Profiles to Enable OmniAnalytics Access (Managed Package)

For the managed package runtime, in the Salesforce Winter '21 release, a critical update enforces user profile restrictions for Apex classes that Aura and Lightning Web Components use. To configure OmniAnalytics, users must have permission in their profiles or permission sets to access the FetchStaticResourceUrl and OmniAnalyticsController Apex classes.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to Setup.
    
    - In Lightning Experience, click the gear icon and select **Setup** from the menu.
    - In Salesforce Classic, click the user menu and select **Setup** from the menu.
2. In the **Quick Find** field, enter profiles, then click **Profiles**.
3. Click the name of a profile for OmniAnalytics users.
4. On the profile page, click the **Enabled Apex Class Access** link.
5. Click **Edit**.
6. From the Available Apex Classes list, select the FetchStaticResourceUrl class.
7. To move the class to the Enabled Apex Classes list, click the **Add** button.
8. From the Available Apex Classes list, select the OmniAnalyticsController class.
9. To move the class to the Enabled Apex Classes list, click the **Add** button.
10. Click **Save**.
11. Repeat steps 3 through 10 for each profile for OmniAnalytics users.

What’s next:

- To give guest users read-only access to OmniAnalytics, see [Edit Sharing Settings to Enable OmniAnalytics Access for Guest Users (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_edit_sharing_settings_to_enable_omnianalytics_access_for_guest_users.htm&release=264.0.0&type=5 "For the managed package runtime, to have read-only access to OmniAnalytics, guest users must have sharing settings in their profiles for the Vlocity Tracking Group, Vlocity Web Tracking Configuration, and Omni User Session objects.").
- After you have enabled OmniAnalytics access, see the [Workflow to Configure Internal OmniAnalytics (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_to_configure_internal_omnianalytics.htm&release=264.0.0&type=5 "For the managed package runtime, Vlocity OmniAnalytics can track user interactions with Omniscripts and Flexcards without the use of a third-party tag manager.").