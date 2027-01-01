---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e31d3262a9119c55eb8fd6f8dcc3f6734c36b93215529dfff2c339db5f38993d
title: Edit the Vlocity Tracking Group for Google Analytics (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_edit_the_vlocity_tracking_group_for_google_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_edit_the_vlocity_tracking_group_for_google_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9285250bcd7dc8fc0e9ef22220982485c64b1c8cf3e06dd921e21e3dee0d454e
description: For the managed package runtime, you can edit a Vlocity Tracking Group to send its data to Google Analytics without changing the components it includes.
products:
  - Omnistudio
release: "264"
---
# Edit the Vlocity Tracking Group for Google Analytics (Managed Package)

For the managed package runtime, you can edit a Vlocity Tracking Group to send its data to Google Analytics without changing the components it includes.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the Vlocity Tracking Groups tab and click **AnalyticsTest**.
    
    This is the [Tracking Group you created previously](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_tracking_group_and_add_components_to_track.htm&release=264.0.0&type=5 "For the managed package runtime, to specify a group of components to be tracked together, you create a Vlocity Tracking Group and add Omniscript and Flexcard components to it."). Editing this Tracking Group lets you use the [Lightning App Page you created previously](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_lightning_app_page_with_a_tracking_manager.htm&release=264.0.0&type=5 "For the managed package runtime, the Vlocity Tracking Manager is a Lightning Web Component that must be included in any Lightning page that includes components tracked with OmniAnalytics. It listens for user interaction events and sends data for those events to VlocityTrackingEntry__c objects, VlocityTrackingEvent__e Platform Events, or both.").
2. Click **Edit**.
3. Change the **Tracking Group Type** to **Web**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    A specific Omniscript or Flexcard can belong to two Tracking Groups provided that one is **Internal** and the other is **Web**.
4. Click in the **Vlocity Web Tracking Configuration** field and select **GoogleAnalyticsTest** from the list.
5. Click **Save**.
6. Close and reopen the browser to refresh the session storage. (Refreshing the browser is not sufficient.)

What’s next: After you edit the Vlocity Tracking Group, the next step is to [Interact with the Example Omniscript and Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_interact_with_the_example_omniscript_and_card.htm&release=264.0.0&type=5 "For the managed package runtime, to generate tracking data, you must interact with the example Omniscript and Flexcard as if you were an end user.") in the same way you did in the Internal workflow.