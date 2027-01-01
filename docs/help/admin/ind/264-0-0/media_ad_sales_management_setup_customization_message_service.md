---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 417a0477e90b3806d74d0e9977ce0a736d2a6abe4448e3b81848afd7d87c22a3
title: Media Plan Customizations with Lightning Message Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_setup_customization_message_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_message_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2e64777bcfffded9807001fd5c364e718e7d5f33b3dd2c37f0ea684d7b9152e
description: Lightning Message Service is a Lightning Web Component (LWC) that Advertising Sales Management uses to enable company's to implement business processes that are unique to their ad sales business process. The message channels provided with Advertising Sales Management enable admins to configure processes related to managing values for dependent fields on the Line Item Configuration tab, to execute actions for ad placements in a media plan, and to refresh media plans.
products:
  - Media
release: "264"
---
# Media Plan Customizations with Lightning Message Service

Lightning Message Service is a Lightning Web Component (LWC) that Advertising Sales Management uses to enable company's to implement business processes that are unique to their ad sales business process. The message channels provided with Advertising Sales Management enable admins to configure processes related to managing values for dependent fields on the Line Item Configuration tab, to execute actions for ad placements in a media plan, and to refresh media plans.

- **[Lightning Message Service Resources](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_message_service_resources.htm&release=264.0.0&type=5)**  
    Before you start working with Lightning Message Service to implement your company's ad sales business processes, review the resources of Lightning Message Service to understand how it works.
- **[Dependent Field Configuration with Messaging Channel](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_message_service_dependent_field.htm&release=264.0.0&type=5)**  
    The lightning\_\_MediaASM\_ConfigurationDependentFieldResponseNotification message channel along with an Ad Availability View Configuration record enables you to implement a process to decide value of dependent fields on the Line Item tab of the Line Item Configuration panel of media plans based on the value of the fields that the dependent field is relies on.
- **[Ad Placement Table Refresh and Quick Action Execution with Message Channels](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_setup_customization_message_service_other.htm&release=264.0.0&type=5)**  
    Admins can configure a message channel to refresh the information available in media plans whenever custom scheduled processes or asynchronous processes make changes to the information related to media plans. For each ad placement of media plans, a set of quick actions are available by default. Admins can add a custom quick action that invokes a message channel.