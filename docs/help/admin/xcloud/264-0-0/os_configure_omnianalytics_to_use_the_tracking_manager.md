---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3127a7743bb2e09c5022280ea4951611a8ab2dbac18034d14e9fe19d4b54007
title: Configure OmniAnalytics to Use the Tracking Manager (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_omnianalytics_to_use_the_tracking_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_omnianalytics_to_use_the_tracking_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4ed6971ce1b8579aacaa1c251dc4ee442d9fd5a600c6f5f5a4f504bc1e5dae4
description: For the managed package runtime, after you create a Tracking Manager for the third-party analytics vendor, you must reference it from a Tracking Configuration and Tracking Group.
products:
  - Omnistudio
release: "264"
---
# Configure OmniAnalytics to Use the Tracking Manager (Managed Package)

For the managed package runtime, after you create a Tracking Manager for the third-party analytics vendor, you must reference it from a Tracking Configuration and Tracking Group.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Follow the steps in [Workflow for Creating a Tracking Configuration and Adding Event Types (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_creating_a_tracking_configuration_and_adding_event_types.htm&release=264.0.0&type=5 "For the managed package runtime, a Vlocity Web Tracking Configuration specifies a third-party tag manager and account to which to send tracking data. Vlocity Web Tracking Event Types specify data formats for specific events. In the workflow example, Event Types pass Omniscript data to Google Analytics."), except:
    
    1. Type a **Vendor Name**, for example MixPanel.
    2. In the **Visualforce Page** field, type the name of the Visualforce page you created.
    3. When creating each Vlocity Web Tracking Event Type, specify the **Event Payload** for the third-party analytics vendor.
    4. Create [Inclusion Rules](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_inclusion_rule_for_an_event_type.htm&release=264.0.0&type=5 "For the managed package runtime, a Vlocity Web Tracking Event Type can have an Inclusion Rule, which specifies a true-or-false condition that determines whether an event is sent to a third-party analytics vendor such as Google Analytics.") if you need them.
2. Follow the steps in [Create a Tracking Group and Add Components to Track (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_tracking_group_and_add_components_to_track.htm&release=264.0.0&type=5 "For the managed package runtime, to specify a group of components to be tracked together, you create a Vlocity Tracking Group and add Omniscript and Flexcard components to it."), except:
    
    1. Specify a **Tracking Group Type** of **Web**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
        
        Note
        
        A specific Omniscript or Flexcard can belong to two Tracking Groups provided that one is **Internal** and the other is **Web**.
    2. For the **Vlocity Web Tracking Configuration**, specify the configuration you created in the previous step.
3. Follow the steps in [Create a Lightning App Page with a Tracking Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_lightning_app_page_with_a_tracking_manager.htm&release=264.0.0&type=5 "For the managed package runtime, the Vlocity Tracking Manager is a Lightning Web Component that must be included in any Lightning page that includes components tracked with OmniAnalytics. It listens for user interaction events and sends data for those events to VlocityTrackingEntry__c objects, VlocityTrackingEvent__e Platform Events, or both.").