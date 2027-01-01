---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53fa77342a67b2c3d77cf0278a62c6fb25bf303830870575a86081848d00cd03
title: Reload a Flexcard After Updating an LWC Omniscript in a Flyout (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_reload_a_flexcard_after_updating_an_lwc_omniscript_in_a_flyout.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_reload_a_flexcard_after_updating_an_lwc_omniscript_in_a_flyout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ae600b4f7a1099beec18050cce486d8f8b9115f23e030670ae64715c138cd93
description: For the managed package runtime, update information on a Flexcard after saving changes to an LWC Omniscript embedded in a flyout. Add a flyout action on a Flexcard that triggers an event, and create an event listener on the card to refresh. When the card you want to refresh hears the event, it executes a Card Reload action.
products:
  - Omnistudio
release: "264"
---
# Reload a Flexcard After Updating an LWC Omniscript in a Flyout (Managed Package)

For the managed package runtime, update information on a Flexcard after saving changes to an LWC Omniscript embedded in a flyout. Add a flyout action on a Flexcard that triggers an event, and create an event listener on the card to refresh. When the card you want to refresh hears the event, it executes a Card Reload action.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

1. Create an LWC Omniscript, to embed in your Flexcard flyout. See [Create an LWC Omniscript in the LWC Omniscript Designer (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_lwc_omniscript_in_the_lwc_omniscript_designer.htm&release=264.0.0&type=5 "For the managed package runtime, create an LWC Omniscript to build a script in the LWC Omniscript Designer.") .
2. Add a [Navigation Action](https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_action.htm&release=264.0.0&type=5 "For the managed package runtime, navigate to various Salesforce experiences from Omniscript using the Navigate Action element."), and select **Pub/Sub** in the **Messaging Framework** section of the Properties panel.

To reload a Flexcard:

1. Create or open a Flexcard in the Flexcard Designer.
2. To embed the LWC Omniscript in a flyout, drag an **Action** element from the Build panel onto the canvas.
3. Select Flyout as the **Action Type**.
4. If the Flexcard you want to refresh is different from this Flexcard, open that Flexcard from the Flexcards home tab.
5. From the Setup panel click **\+ Add New** next to **Event Listener**, and enter the values for the settings as follows:
    
    **Event Type**: Pubsub
    
    **Channel Name**: Enter omniscript\_action.
    
    **Event Name**: data
    
    **Action Type**: Card
    
    **Type**: Reload