---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47e1d3b25bbbb23fb1061976712984582ef9e96265560c7f5499630536e574ef
title: Activate the Story-SLDS Component (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_activate_the_story_slds_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_activate_the_story_slds_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e74f8b04a2599926579349b44aed5558f580008badae1bb3bdf21a4b69d262d6
description: For the managed package runtime, to display a Customer Story on a Lightning or Community page, the story-slds component must be active. The story-slds component displays a timeline of all interactions with a customer in a single, chronological feed.
products:
  - Omnistudio
release: "264"
---
# Activate the Story-SLDS Component (Managed Package)

For the managed package runtime, to display a Customer Story on a Lightning or Community page, the story-slds component must be active. The story-slds component displays a timeline of all interactions with a customer in a single, chronological feed.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Go to the Vlocity Cards tab in your org, and search for story-slds, and click **story-slds (Version 3)** to open the story card layout in the Vlocity Card Designer.
    
    Beginning with Vlocity Health and Insurance Summer '19, select Version 3 for an LWC enabled story-slds. For an Angular story-slds component, select Version 2.
2. Confirm **Enable LWC** is selected in the Layout pane.
    
    If using an Angular story-slds, use **story-slds (Version 2)**.
3. In the Cards pane, click Activate for each object you want to display in the story and disable Activate for those you want to hide.
4. In the Layout pane, click **Activate**.