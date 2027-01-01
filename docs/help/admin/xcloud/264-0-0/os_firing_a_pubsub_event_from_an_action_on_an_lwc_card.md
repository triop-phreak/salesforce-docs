---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2d8443aed42f2184ba17cec7280f5c85edc2e5600f9e1f624af0654b9693000
title: Firing a Pubsub Event from an Action on an LWC Card (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_firing_a_pubsub_event_from_an_action_on_an_lwc_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_firing_a_pubsub_event_from_an_action_on_an_lwc_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d286d42e493db7df172d4a3a85809b34f6166954e248fd65f2654d2009a8720
description: For the managed package runtime, beginning with Vlocity Insurance and Health Vlocity Spring '20, Vlocity supports firing pubsub events from an action to notify another component on a page or application of an event occurring. For example, create an action link that fires a pubsub event called openPolicy that opens a Policy record page from any component that listens for the event.
products:
  - Omnistudio
release: "264"
---
# Firing a Pubsub Event from an Action on an LWC Card (Managed Package)

For the managed package runtime, beginning with Vlocity Insurance and Health Vlocity Spring '20, Vlocity supports firing pubsub events from an action to notify another component on a page or application of an event occurring. For example, create an action link that fires a pubsub event called openPolicy that opens a Policy record page from any component that listens for the event.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

**Before you begin**

Create an event or get the name of the event to fire.

1. Open the Vlocity Cards tab, and click a layout to open a version in the Card Designer.
2. In the Actions section of a State, click **\+ Add PubSub Action**.
3. In the **Id** field, to distinguish the action from other actions in the Card Designer, enter a unique name. For example, openPolicy.
4. In the **Display Name** field, enter the name to display to the user. For example, **Go to Policy**.
5. (Optional) In the **Vlocity Icon** field, select a Vlocity icon or an [SLDS icon](https://www.lightningdesignsystem.com/icons/) to display next to the action link. For a complete list of Vlocity Icons, go to the Vlocity Actions tab, open any action, and click the **Vlocity Icons** header label to reveal the list of icons.
6. In the **Event Name** field, enter the name of an event to fire.
7. In the **Message** field, enter a message for the event.
8. (Optional) Check the **Actions Options** checkbox to pass **Custom Parameters** and add **Conditions**. See [Configuring Action Options (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configuring_action_options.htm&release=264.0.0&type=5 "For the managed package runtime, configure additional options for Vlocity Actions, Omniscript Actions, and Custom Actions on a card state by enabling the Action Options feature.").