---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 794195aaca141dc28a67cc36efad328f4a150800b49b6cf2e7c2ad4fb02bde09
title: Workflow for Creating a Tracking Configuration and Adding Event Types (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_workflow_for_creating_a_tracking_configuration_and_adding_event_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_creating_a_tracking_configuration_and_adding_event_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2628ede237d9857c6f773f0dc1d382c7211db7fa0c83f6075e57874c061a955d
description: For the managed package runtime, a Vlocity Web Tracking Configuration specifies a third-party tag manager and account to which to send tracking data. Vlocity Web Tracking Event Types specify data formats for specific events. In the workflow example, Event Types pass Omniscript data to Google Analytics.
products:
  - Omnistudio
release: "264"
---
# Workflow for Creating a Tracking Configuration and Adding Event Types (Managed Package)

For the managed package runtime, a Vlocity Web Tracking Configuration specifies a third-party tag manager and account to which to send tracking data. Vlocity Web Tracking Event Types specify data formats for specific events. In the workflow example, Event Types pass Omniscript data to Google Analytics.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note You can export and import Vlocity Web Tracking Configuration and Vlocity Web Tracking Event Type objects as DataPacks. The corresponding Omniscripts and Flexcards are not included.

1. Create the Tracking Configuration.
2. Create the Omniscript Event Types.
3. Create the Card Event Type.

What’s next: After you have created a Tracking Configuration and added Event Types, the next step in the parent workflow is to [Edit the Vlocity Tracking Group for Google Analytics (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_edit_the_vlocity_tracking_group_for_google_analytics.htm&release=264.0.0&type=5 "For the managed package runtime, you can edit a Vlocity Tracking Group to send its data to Google Analytics without changing the components it includes.") to link it to the Tracking Configuration.

- **[Create the Tracking Configuration (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_tracking_configuration.htm&release=264.0.0&type=5)**  
    For the managed package runtime, third-party analytics vendors require a Tracking Configuration in addition to a Tracking Group.
- **[Create the Omniscript Event Types (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_omniscript_event_types.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Omniscript Event Types arrange Omniscript data in the format that Google Analytics Ecommerce expects.
- **[Create the Card Event Type (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_the_card_event_type.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Card Event Type arranges Card data in the format that Google Analytics Ecommerce expects.