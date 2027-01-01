---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c03d3118ff14b61351a54bbce348e64157d09b04b4fe4a11667429c65567ddf
title: Create a Tracking Group and Add Components to Track (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_tracking_group_and_add_components_to_track.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_tracking_group_and_add_components_to_track.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02d088317f29666abd457cc2b418367aaca7e6a23289f1f678e449baf75f67b8
description: For the managed package runtime, to specify a group of components to be tracked together, you create a Vlocity Tracking Group and add Omniscript and Flexcard components to it.
products:
  - Omnistudio
release: "264"
---
# Create a Tracking Group and Add Components to Track (Managed Package)

For the managed package runtime, to specify a group of components to be tracked together, you create a Vlocity Tracking Group and add Omniscript and Flexcard components to it.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

If you are following the workflow example, you add the example Omniscript and Flexcard to the Vlocity Tracking Group in this task.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note You can export and import Vlocity Tracking Group and Vlocity Tracking Component objects as DataPacks. The referenced Omniscripts and Flexcards are not included.

1. Click the App Launcher and go to the Vlocity Tracking Groups tab.
2. Click **New**.
3. In the Name field, type AnalyticsTest.
4. From the Tracking Group Type drop-down list, select **Internal**.
    
    **Internal** specifies that you aren't using a third-party Analytics system. **Web** specifies that you are using a third-party system such as Google Analytics.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    A specific Omniscript or Flexcard can belong to two Tracking Groups provided that one is **Internal** and the other is **Web**.
5. Make sure the **Active** box is checked.
    
    ![In the New Vlocity Tracking Group window, the Name is AnalyticsTest, the Tracking Group Type is Internal, and the Active box is checked. All other fields are blank.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/group.png)
6. Click **Save**. The page for the new tracking group opens.
7. Click **Add Component**.
8. Select the **E-commerce Buyflow Omniscript** from the **Available** list and move it to the **Selected** list.
9. Collapse the **Omniscript** list and expand the **VlocityCard** list.
10. Select the **DocumentationTestCard** from the **Available** list and move it to the **Selected** list.
    
    ![In the Add Component window, the E-commerce Buyflow OmniScript and DocumentationTestCard are selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/addcomponent.png)
11. Click **Save**. The Vlocity Tracking Group should look like this:
    
    ![On the Vlocity Tracking Group page for AnalyticsTest, rows for one OmniScript and one Card are listed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/addedcomponents.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    If you make changes to a Tracking Group, you must close and reopen the browser to refresh the session storage. (Refreshing the browser is not sufficient.)

What’s next: After you have created a Tracking Group, the next task is to [Create a Lightning App Page with a Tracking Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_lightning_app_page_with_a_tracking_manager.htm&release=264.0.0&type=5 "For the managed package runtime, the Vlocity Tracking Manager is a Lightning Web Component that must be included in any Lightning page that includes components tracked with OmniAnalytics. It listens for user interaction events and sends data for those events to VlocityTrackingEntry__c objects, VlocityTrackingEvent__e Platform Events, or both.").