---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fa3c4d3ead4ed0409c4258eeaa40bf47a9047851b23477114e9409988460cc2
title: Workflow for Configuring OmniAnalytics for a Third-Party Analytics Vendor (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_workflow_for_configuring_omnianalytics_for_a_third_party_analytics_vendor.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_configuring_omnianalytics_for_a_third_party_analytics_vendor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa71731fa860f6ba80fa78c55e1b3a6a4da894b19fcea4c4b551beb7ebf352b8
description: For the managed package runtime, Vlocity OmniAnalytics can support other third-party analytics vendors aside from Google Analytics.
products:
  - Omnistudio
release: "264"
---
# Workflow for Configuring OmniAnalytics for a Third-Party Analytics Vendor (Managed Package)

For the managed package runtime, Vlocity OmniAnalytics can support other third-party analytics vendors aside from Google Analytics.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

These tasks are for editing and referencing a Visualforce page. To use a static resource instead, which you must do to use a Safari browser, see [Workflow for Using a Static Resource Instead of a Visualforce Page (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_using_a_static_resource_instead_of_a_visualforce_page.htm&release=264.0.0&type=5 "For the managed package runtime, the code that a Vlocity Web Tracking Configuration uses to communicate with a third-party analytics vendor can reside in either a Visualforce page or a static resource. If you use the Safari browser, your Vlocity Web Tracking Configuration must reference a static resource.").

Before You Begin

1. Register with the third-party analytics vendor.
2. Copy the vendor's `<script>` code.
3. Learn about the vendor's event names and JSON payload structures.

1. [Edit the Tracking Manager Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_edit_the_tracking_manager_component.htm&release=264.0.0&type=5 "For the managed package runtime, to use a third-party analytics vendor, the first step is to clone the Visualforce page for the Tracking Manager and add third-party code to it.").
2. [Configure OmniAnalytics to Use the Tracking Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_omnianalytics_to_use_the_tracking_manager.htm&release=264.0.0&type=5 "For the managed package runtime, after you create a Tracking Manager for the third-party analytics vendor, you must reference it from a Tracking Configuration and Tracking Group.").

- **[Edit the Tracking Manager Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_edit_the_tracking_manager_component.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to use a third-party analytics vendor, the first step is to clone the Visualforce page for the Tracking Manager and add third-party code to it.
- **[Configure OmniAnalytics to Use the Tracking Manager (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_omnianalytics_to_use_the_tracking_manager.htm&release=264.0.0&type=5)**  
    For the managed package runtime, after you create a Tracking Manager for the third-party analytics vendor, you must reference it from a Tracking Configuration and Tracking Group.