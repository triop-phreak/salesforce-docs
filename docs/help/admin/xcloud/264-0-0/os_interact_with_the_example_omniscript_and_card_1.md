---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1205971a15a8f729caa5ae8a17064530bf596a45a3d6312d223badadd999288
title: Interact with the Example Omniscript and Card (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_interact_with_the_example_omniscript_and_card_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_interact_with_the_example_omniscript_and_card_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 354f46e8c5dfb4e4fa3edc912018dfa6288fd1de1fae15a97a954db63c6bd219
description: For the managed package runtime, to generate tracking data, you must interact with the example Omniscript and Flexcard as if you were an end user.
products:
  - Omnistudio
release: "264"
---
# Interact with the Example Omniscript and Card (Managed Package)

For the managed package runtime, to generate tracking data, you must interact with the example Omniscript and Flexcard as if you were an end user.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

If you click **Save for later** in an Omniscript, subsequent actions in the resumed Omniscript are not tracked.

If a Flexcard opens a new page in the current browser tab, subsequent actions are not tracked.

1. Click the App Launcher and go to the Analytics Test Page.
2. In the Omniscript, choose a device and click **Next**.
3. Click **Add to Cart**.
4. Click **Proceed**.
5. Click **Proceed** again.
6. Click **Pay Now**.
7. Click **Generate Receipt**. The page will look something like this:
    
    ![The Analytics Test Page contains the sample OmniScript and Card. The last step of the sample OmniScript is Order Receipt, which lists order information and has a Previous button. Steps listed are Select Device, View Quote, Cart Details, Review Cart, Shipping Address, Provide Payment, and Order Receipt. Order Receipt is highlighted. The sample Card displays a user Id and Name and has NavigateAction and NavigateActionNewWindow buttons.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/oapagedone.png)
8. In the Flexcard, click **NavigateActionNewWindow**. A browser tab opens to the Google website.
9. Close the Google browser tab.
10. Refresh the browser, click a few Omniscript steps, and stop before you reach the last step. Repeat this several times, stopping at a different step each time. This simulates purchase completion data. In some of these repetitions, also click **NavigateActionNewWindow** in the Flexcard.

What’s next:

- In the [Workflow to Configure Internal OmniAnalytics (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_to_configure_internal_omnianalytics.htm&release=264.0.0&type=5 "For the managed package runtime, Vlocity OmniAnalytics can track user interactions with Omniscripts and Flexcards without the use of a third-party tag manager."), the next task is to [View the Tracking Data in the Vlocity Tracking Group Page (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_view_the_tracking_data_in_the_vlocity_tracking_group_page.htm&release=264.0.0&type=5 "For the managed package runtime, after you have interacted with the example Omniscript and Flexcard, tabs for these components are added to the Vlocity Tracking Group page. On these tabs, you can generate reports of the interaction data being tracked.").
- In the [Workflow to Configure OmniAnalytics with Google Analytics (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_to_configure_omnianalytics_with_google_analytics.htm&release=264.0.0&type=5 "For the managed package runtime, Vlocity OmniAnalytics can track user interactions with Omniscripts and Flexcards in combination with Google Analytics and Google Tag Manager."), the next task is to [View the Tracking Data in Google Analytics (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_view_the_tracking_data_in_google_analytics.htm&release=264.0.0&type=5 "For the managed package runtime, in the Workflow to Configure OmniAnalytics with Google Analytics documentation, after you view the example Omniscript and Card, you can view the data in Google Analytics. This is the final step in the workflow.").