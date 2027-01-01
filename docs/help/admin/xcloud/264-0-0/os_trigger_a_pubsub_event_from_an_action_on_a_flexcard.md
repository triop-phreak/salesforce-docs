---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4486e22e8d22e14a8d8cb591efef7f330939de44aefa130a33638f3043063eaa
title: Trigger a Pubsub Event from an Action on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_trigger_a_pubsub_event_from_an_action_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_trigger_a_pubsub_event_from_an_action_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 956ceb4a682745ff0b243654419f8cf1af113e556078b07efca497823a703001
description: For the managed package runtime, enable an action on a Flexcard to notify another component, such as another Flexcard on a page or application, of an event occurring. For example, update a list of products on one Flexcard from a filter on another Flexcard on the same page or application.
products:
  - Omnistudio
release: "264"
---
# Trigger a Pubsub Event from an Action on a Flexcard (Managed Package)

For the managed package runtime, enable an action on a Flexcard to notify another component, such as another Flexcard on a page or application, of an event occurring. For example, update a list of products on one Flexcard from a filter on another Flexcard on the same page or application.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

See [Communicate Across the DOM](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.events_pubsub).

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

example

Example: Update Product List

Let's say you want to create a Lightning page that displays a filterable list of products. You need two Flexcards, one that triggers an event, and another that listens for the event and executes an action. Your Filter Flexcard displays the filters, and has an Apply button that when clicked triggers an event. Your Product List Flexcard displays product information, listens for the triggered event, and then executes an action.

When a user selects a filter, such as <$2000, and clicks the Apply button from the Filter Flexcard, only products that cost less than $2000 are visible in the Product List Flexcard. The event triggers an action that updates the product list.

1. From the Flexcard Designer, drag an **Action** element into a state.
2. Select **Event** from the **Action Type** dropdown.
3. Select **Pubsub** from the **Event Type** dropdown.
4. To update the channel in which the event posts, enter a **Channel Name**. By default, the channel name is the Flexcard name.
    
    Beginning Winter '22, **Channel Name** supports registering dynamic events based on the `{recordId}`. For example, enter a channel name such as productViewCard\_{recordId}. You must define the context variable in your Flexcard's datasource configuration to see expected results in Preview.
    
    Beginning Spring '22, to register dynamic events based on a parent attribute or a session variable, **Channel Name** supports the `{Parent.attr}` (on a [child Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_embed_flexcard_inside_another_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, embed a reusable Flexcard as a child inside another Flexcard. The child Flexcard can have its own data source. Or, the parent can override the child's data source with its own data source. The parent can also pass specific data to the child, such as its recordId to use as the child's contextId.") only) and `{Session.var}` context variables. For example, enter a channel name such as chnl{Parent.name} or channel\_{Session.recordLimit}. See [Register Dynamic Custom and Pubsub Events (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_register_dynamic_custom_and_pubsub_events.htm&release=264.0.0&type=5 "For the managed package runtime, register events based on dynamic event and channel names. Use a parent attribute, a recordId, or a session variable within the Channel Name and Event Name of a pubsub event, or the Event Name of a custom event.").
5. In **Event Name**, enter the name of the event.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important
    
    Don’t use these reserved names: **reload**, **updatedatasource**, **remove**.
    
    See [Flexcards Reserved Event and Channel Names (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_reserved_event_and_channel_names.htm&release=264.0.0&type=5 "For the managed package runtime, when configuring pubsub and custom events, there are some event names and channel names that are reserved for specific purposes. These reserved names are listed here.").
    
    Beginning Spring '22, to register dynamic events based on a parent attribute or a session variable, **Event Name** supports `{Parent.attr}` (on a [child Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_embed_flexcard_inside_another_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, embed a reusable Flexcard as a child inside another Flexcard. The child Flexcard can have its own data source. Or, the parent can override the child's data source with its own data source. The parent can also pass specific data to the child, such as its recordId to use as the child's contextId.") only), `{recordId}`, and `{Session.var}` context variables. For example, enter an event name such as event\_{Parent.name} or evnt{Session.recordLimit}. See [Register Dynamic Custom and Pubsub Events (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_register_dynamic_custom_and_pubsub_events.htm&release=264.0.0&type=5 "For the managed package runtime, register events based on dynamic event and channel names. Use a parent attribute, a recordId, or a session variable within the Channel Name and Event Name of a pubsub event, or the Event Name of a custom event.").
6. (Optional) To pass contextual data as a key/value pair, click **\+ Add New** next to **Input Parameters**, and perform the following tasks:
    
    1. Enter a variable name in the **Key** field.
    2. Enter the variable value in the **Value** field.
7. (Optional) To configure other options common among all action properties, see [Flexcards Action Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_properties.htm&release=264.0.0&type=5 "For the managed package runtime, Action element properties are configurable from the Properties panel in the Flexcard Designer when you select an Action element. With the Action element, create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.").
8. Configure the event listener that performs an action when the event is fired. See [Add an Event Listener to a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_event_listener_to_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, add an event listener that listens for an event fired from a component and performs an action in response. With a Pubsub Event, listen for an event from another component, such as another Flexcard on the same Lightning page. With a Custom event, listen for an event fired from a child Flexcard or from an element on the card.").