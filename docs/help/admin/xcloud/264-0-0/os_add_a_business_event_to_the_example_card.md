---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e61de856b270b0af6e54fada53c083d214c56d56553e1622a0831c9b7e8e27d1
title: Add a Business Event to the Example Card (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_a_business_event_to_the_example_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_business_event_to_the_example_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b70bebe85307ba49824a8b4b1b371de970e2e6ba6a558f4adeedf95447a63356
description: For the managed package runtime, you can't define complex JSON structures in a Flexcard. However, you can specify key/value pairs in Setup in the Custom Fields section. After creating the tracking configuration and adding event types, you can use merge fields to add the values to a complex JSON structure.
products:
  - Omnistudio
release: "264"
---
# Add a Business Event to the Example Card (Managed Package)

For the managed package runtime, you can't define complex JSON structures in a Flexcard. However, you can specify key/value pairs in Setup in the Custom Fields section. After creating the tracking configuration and adding event types, you can use merge fields to add the values to a complex JSON structure.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. In the Vlocity Flex Cards tab, expand **DocumentationTestCard** and click **DocumentationTestCard (version 1)**.
2. Click **New Version**.
3. Click **Setup**.
4. Scroll down to the Tracking Custom Data section, and in the **Business Event** field, type Back\_to\_School.
5. Click **Activate**, then click **Done**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    If the **Business Event** and **Business Category** fields aren't sufficient for your use case, you can define key/value pairs in the Custom Fields section. For additional configuration details, see [Event Tracking for Custom Fields (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_event_tracking_for_custom_fields.htm&release=264.0.0&type=5 "For the managed package runtime, for Integration Procedures and Omniscripts, you can add your own custom fields to the data stored by the Tracking Service. In Summer '20 and later releases, you can add custom fields to Flexcards as well.").

What’s next: This is the last task in the current workflow. For the next task in the parent workflow, see [Workflow for Creating a Tracking Configuration and Adding Event Types (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_creating_a_tracking_configuration_and_adding_event_types.htm&release=264.0.0&type=5 "For the managed package runtime, a Vlocity Web Tracking Configuration specifies a third-party tag manager and account to which to send tracking data. Vlocity Web Tracking Event Types specify data formats for specific events. In the workflow example, Event Types pass Omniscript data to Google Analytics.").