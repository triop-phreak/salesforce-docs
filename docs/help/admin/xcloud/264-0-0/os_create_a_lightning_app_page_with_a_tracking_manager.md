---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0382eb1912a3f18ae64e121a2d7f3be394a4980b1896c68311f6ae72b7d9cd9
title: Create a Lightning App Page with a Tracking Manager (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_lightning_app_page_with_a_tracking_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_lightning_app_page_with_a_tracking_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52549a8498698a3203d5f5bc0831cbcbe9f151b4a32e1dea4800503e2be7149b
description: For the managed package runtime, the Vlocity Tracking Manager is a Lightning Web Component that must be included in any Lightning page that includes components tracked with OmniAnalytics. It listens for user interaction events and sends data for those events to VlocityTrackingEntry__c objects, VlocityTrackingEvent__e Platform Events, or both.
products:
  - Omnistudio
release: "264"
---
# Create a Lightning App Page with a Tracking Manager (Managed Package)

For the managed package runtime, the Vlocity Tracking Manager is a Lightning Web Component that must be included in any Lightning page that includes components tracked with OmniAnalytics. It listens for user interaction events and sends data for those events to VlocityTrackingEntry\_\_c objects, VlocityTrackingEvent\_\_e Platform Events, or both.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

If the Vlocity Tracking Group to which the components belong is configured to communicate with an external tag manager, the Vlocity Tracking Manager sends event data to that tag manager.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

To be tracked, an Omniscript must be in the same page context as a Vlocity Tracking Manager component. An Omniscript called from a Flexcard cannot be tracked if the current page is replaced or destroyed.

If you are following the workflow example, in this task you add the example Omniscript and Flexcard to a Lightning App Page.

1. In Setup, in the **Quick Find** box, type lightning app, then click **Lightning App Builder**.
2. Click **New**.
3. Select **App Page**, then click **Next**.
4. In the **Label** field, type Analytics Test Page, then click **Next**.
5. Click **One Region**, then click **Finish**. The new page opens in Lightning App Builder.
6. Drag the **Documentation/OmniAnalytics/English** custom component onto the page canvas.
7. Drag the **DocumentationTestCard** custom component onto the page canvas below the first component.
8. Drag the **Vlocity Tracking Manager** custom component onto the page canvas below the others. This component has no UI.
9. Click **Save**, then **Activate**.
10. (Optional) Click **Lightning Experience**, select an existing app, then click **Add page to app**.
11. Click **Save**, then click **Back** to exit Lightning App Builder.
12. Click the App Launcher and go to the Analytics Test Page.
13. Verify that the Analytics Test Page looks like this:
    
    ![The Analytics Test Page contains the sample OmniScript and Card. The first step of the sample OmniScript is Select Device, which has a Choose a device field and a Next button. Steps listed are Select Device, View Quote, Cart Details, Review Cart, Shipping Address, Provide Payment, and Order Receipt. Select Device is highlighted. The sample Card displays a user Id and Name and has NavigateAction and NavigateActionNewWindow buttons.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/oapage.png)

What’s next: After you have created the Lightning App Page, the next task is to [Interact with the Example Omniscript and Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_interact_with_the_example_omniscript_and_card.htm&release=264.0.0&type=5 "For the managed package runtime, to generate tracking data, you must interact with the example Omniscript and Flexcard as if you were an end user.") to generate tracking data.