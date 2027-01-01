---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d3b75e4520f3a6f3b3aeeb0db240aaca250b18714f8f7a47132f5842eb23597
title: Remove an Object from the Customer Story (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_remove_an_object_from_the_customer_story.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_remove_an_object_from_the_customer_story.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 111e9242e638ff96c4c8f4f1f1997e5c7151a185ca28714551393cf51f404b7d
description: For the managed package runtime, you can remove any of the preconfigured objects from the Customer Story. The Vlocity Customer Story displays a timeline of all interactions with the customer in a single, chronological feed.
products:
  - Omnistudio
release: "264"
---
# Remove an Object from the Customer Story (Managed Package)

For the managed package runtime, you can remove any of the preconfigured objects from the Customer Story. The Vlocity Customer Story displays a timeline of all interactions with the customer in a single, chronological feed.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From Setup, click **Develop** , then click **Custom Settings**.
2. Click **Story Object Configuration**.
3. Click **Manage**.
4. Click **Delete** for the object that you want to remove.
5. When prompted, click **Ok**.
6. (Optional) Deactivate the object from the story-slds card layout. See [Add a Customer Story to a Page with the Story-SLDS Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_customer_story_to_a_page_with_the_story_slds_component.htm&release=264.0.0&type=5 "For the managed package runtime, add a Customer Story to an Account, Contact, Household, or Opportunity page layout with the story-slds component. Display a timeline of all interactions with a customer in a single, chronological feed.").
    
    1. Open **story-slds (Version 3)** from the Vlocity Cards tab.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
        
        Note
        
        Beginning with Vlocity Health and Insurance Summer '19, select Version 3 for an LWC enabled story-slds. For an Angular story-slds component, select Version 2.
    2. If active, unselect **Activate** in the Layout pane to deactivate the card layout.
    3. From the Cards pane, select an active story object card, and unselect **Activate** to deactivate the card.
    4. From the Layout pane, click **Activate** to actiavte the card layout.