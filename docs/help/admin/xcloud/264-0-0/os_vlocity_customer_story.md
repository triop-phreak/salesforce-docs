---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2710d2acfc859af0fe52d89ed3793d5abb2fb759d89df22aad6d2423eaa2f8c
title: Vlocity Customer Story (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_vlocity_customer_story.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_customer_story.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 513b0512d580c2fa688c5ca4242546e3773f77df9418158b8c774dfc1dc07ddf
description: For the managed package runtime, a Customer Story is a history of events for an Account or a Contact. Customer stories are driven by metadata configuration. It displays a timeline of all interactions with the customer in a single, chronological feed.
products:
  - Omnistudio
release: "264"
---
# Vlocity Customer Story (Managed Package)

For the managed package runtime, a Customer Story is a history of events for an Account or a Contact. Customer stories are driven by metadata configuration. It displays a timeline of all interactions with the customer in a single, chronological feed.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Vlocity Customer Story LWC Card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/customer_story_lwc_card.png)

- **[Add a Customer Story to a Page with the Story-SLDS Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_customer_story_to_a_page_with_the_story_slds_component.htm&release=264.0.0&type=5)**  
    For the managed package runtime, add a Customer Story to an Account, Contact, Household, or Opportunity page layout with the `story-slds` component. Display a timeline of all interactions with a customer in a single, chronological feed.
- **[Add a Customer Story to a Page as a Visualforce Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_customer_story_to_a_page_as_a_visualforce_component.htm&release=264.0.0&type=5)**  
    For the managed package runtime, add a Customer Story to an Account, Contact, Household, or Opportunity page layout using a Visualforce component. Display a timeline of all interactions with a customer in a single, chronological feed.
- **[Configure the Objects Displayed in a Customer Story (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_the_objects_displayed_in_a_customer_story.htm&release=264.0.0&type=5)**  
    For the managed package runtime, configure **Story Object Configuration** when adding a Customer Story to a new page layout. For example, create new object configurations for the Opportunity object.
- **[Add a New Object to the Customer Story (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_new_object_to_the_customer_story.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Customer Story includes default customer activities depending on your org's industry. You can also add new story objects to the timeline. Use the Story List Page Limit custom setting to set the maximum number of records returned per story object.
- **[Remove an Object from the Customer Story (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_remove_an_object_from_the_customer_story.htm&release=264.0.0&type=5)**  
    For the managed package runtime, you can remove any of the preconfigured objects from the Customer Story. The Vlocity Customer Story displays a timeline of all interactions with the customer in a single, chronological feed.
- **[Modify the Story List Page Limit (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_modify_the_story_list_page_limit.htm&release=264.0.0&type=5)**  
    For the managed package runtime, set the number of records displayed on your Customer Story. When you add your Customer Story as a story-slds component, you can update the **pageSize** parameter from the default 10 to a different number. If the API returns no page limit, the **Page Limit** number set in Setup > Custom Settings > Story List Page Limit is used instead.
- **[Add or Modify a Customer Story Icon (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_or_modify_a_customer_story_icon.htm&release=264.0.0&type=5)**  
    For the managed package runtime, in the Customer Story, each story object type has an associated icon that appears next to the title of the story item. The icons are automatically retrieved based on the object type.