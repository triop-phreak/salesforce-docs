---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9f2e0c5b6a11b64e271ad6050447901016827af4f8ebc128e5ac8bf8e80f8e1
title: Add Debugging Data to Test Procedure Event Tracking (Vlocity) (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_debugging_data_to_test_procedure_event_trackingvlocity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_debugging_data_to_test_procedure_event_trackingvlocity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36092cb3a63247e1ef07f164ca9bd787b8b809b664fac59e128417ea124de1af
description: For the managed package runtime, when you run a Test Procedure in the Preview tab, JSON data for debugging is included in the Errors/Debug Output pane. To include this debugging data in VlocityTrackingEntry__c object records under the StepDebugInfo JSON node, you can set the value of the OmniAnalyticsTrackingDebug custom setting to True.
products:
  - Omnistudio
release: "264"
---
# Add Debugging Data to Test Procedure Event Tracking (Vlocity) (Managed Package)

For the managed package runtime, when you run a Test Procedure in the Preview tab, JSON data for debugging is included in the Errors/Debug Output pane. To include this debugging data in `VlocityTrackingEntry__c` object records under the `StepDebugInfo` JSON node, you can set the value of the OmniAnalyticsTrackingDebug custom setting to `True`.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

Although OmniAnalytics manages the data collection, the Test Framework uses the data. The OmniAnalyticsTrackingDebug custom setting isn’t dependent on the OmniAnalyticsEnabled custom setting.

These steps apply if you use Omnistudio for Managed Packages.

1. Go to Setup.
    
    - In Lightning Experience, click the gear icon and select **Setup** from the menu.
    - In Salesforce Classic, click the user menu and select **Setup** from the menu.
2. In the Quick Find field, enter Custom Settings.
3. Click **Custom Settings**.
4. Click the letter **G** in the index across the top.
    
    ![The Custom Settings page lists settings with names that begin with G.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/customsettingsg.png)
5. To the left of **General Settings**, click **Manage**.
    
    ![The Custom Settings page lists General Settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/generalsettings.png)
6. Click **New**.
7. Enter a **Name** of OmniAnalyticsTrackingDebug and a **Value** of True.
8. Click **Save**.