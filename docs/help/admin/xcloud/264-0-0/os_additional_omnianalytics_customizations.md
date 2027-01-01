---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55e24f4679c3783e6fb5176f9f29932c200722ef4f86dcc50fd59e321c78af7d
title: Additional OmniAnalytics Customizations (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_additional_omnianalytics_customizations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_additional_omnianalytics_customizations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa94432aa4f743885f2ef9f858f77f656b5cf9be504bb48da71b125d49cb12fc
description: For the managed package runtime, additional OmniAnalytics customizations include inclusion rules for Vlocity Web Tracking Event Types, configuration of other third-party analytics vendors aside from Google Analytics, and using a static resource instead of a Visualforce page.
products:
  - Omnistudio
release: "264"
---
# Additional OmniAnalytics Customizations (Managed Package)

For the managed package runtime, additional OmniAnalytics customizations include inclusion rules for Vlocity Web Tracking Event Types, configuration of other third-party analytics vendors aside from Google Analytics, and using a static resource instead of a Visualforce page.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- **[Create an Inclusion Rule for an Event Type (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_inclusion_rule_for_an_event_type.htm&release=264.0.0&type=5)**  
    For the managed package runtime, a Vlocity Web Tracking Event Type can have an **Inclusion Rule**, which specifies a true-or-false condition that determines whether an event is sent to a third-party analytics vendor such as Google Analytics.
- **[Workflow for Configuring OmniAnalytics for a Third-Party Analytics Vendor (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_configuring_omnianalytics_for_a_third_party_analytics_vendor.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Vlocity OmniAnalytics can support other third-party analytics vendors aside from Google Analytics.
- **[Workflow for Using a Static Resource Instead of a Visualforce Page (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_workflow_for_using_a_static_resource_instead_of_a_visualforce_page.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the code that a Vlocity Web Tracking Configuration uses to communicate with a third-party analytics vendor can reside in either a Visualforce page or a static resource. If you use the Safari browser, your Vlocity Web Tracking Configuration must reference a static resource.