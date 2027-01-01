---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 015916479221e27ff8b60863618295172f079edb5f5c56b64c4d0566c74223b0
title: Trigger a Custom Event from an Action on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_trigger_a_custom_event_from_an_action_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_trigger_a_custom_event_from_an_action_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcab26b3628d8f36a4e457d40a3a59611efa25c362550d9687e392a593dae552
description: For the managed package runtime, notify a Flexcard of an event occurring from an action on an element. Then execute an action based on the event. Custom Events are used to communicate between a child to its parent, whether it's between a child Flexcard and its parent, or between an element and the Flexcard it's on.
products:
  - Omnistudio
release: "264"
---
# Trigger a Custom Event from an Action on a Flexcard (Managed Package)

For the managed package runtime, notify a Flexcard of an event occurring from an action on an element. Then execute an action based on the event. Custom Events are used to communicate between a child to its parent, whether it's between a child Flexcard and its parent, or between an element and the Flexcard it's on.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For example, add an action on an embedded child Flexcard that, when clicked, updates a Field element value on the parent Flexcard. Or, [add an action on an Image element](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_click_event_to_a_flexcard_element.htm&release=264.0.0&type=5 "For the managed package runtime, enable an element on a Flexcard to perform an action when clicked. Supported elements include Image, Block, Icon, and Toggle.") that when clicked, updates a merge field value in a Text element.

See [Communicate with Events](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.events).

1. From the Flexcard Designer, drag an **Action** element into a state.
2. Select **Event** from the **Action Type** dropdown.
3. Select **Custom** from the **Event Type** dropdown.
4. In **Event Name**, enter the name of the event.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important
    
    Don’t use these reserved names: **reload**, **updatedatasource**, **remove**.
    
    See [Flexcards Reserved Event and Channel Names (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_reserved_event_and_channel_names.htm&release=264.0.0&type=5 "For the managed package runtime, when configuring pubsub and custom events, there are some event names and channel names that are reserved for specific purposes. These reserved names are listed here.").
    
    Beginning Spring '22, to register dynamic events based on a parent attribute or a session variable, **Event Name** supports `{Parent.attr}` (on a [child Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_embed_flexcard_inside_another_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, embed a reusable Flexcard as a child inside another Flexcard. The child Flexcard can have its own data source. Or, the parent can override the child's data source with its own data source. The parent can also pass specific data to the child, such as its recordId to use as the child's contextId.") only), `{recordId}`, and `{Session.var}` context variables. For example, enter an event name such as event\_{Parent.name} or evnt{Session.recordLimit}. See [Register Dynamic Custom and Pubsub Events (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_register_dynamic_custom_and_pubsub_events.htm&release=264.0.0&type=5 "For the managed package runtime, register events based on dynamic event and channel names. Use a parent attribute, a recordId, or a session variable within the Channel Name and Event Name of a pubsub event, or the Event Name of a custom event.").
5. (Optional) To enable the event to bubble up through the DOM, select **Bubbles**. See [Configure Event Propagation](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.events_propagation). When triggering a custom event from a nested element such as a block, enable **Bubbles**.
6. (Optional) To enable the event to pass through the shadow DOM boundary, select **Compose**. See [Configure Event Propagation](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.events_propagation). When communicating between child and parent components, such as between a child Flexcard and its parent, or a Flexcard and the Omniscript it's embedded into, enable **Compose** and **Bubbles**.
7. (Optional) To pass contextual data as a key/value pair, click **\+ Add New** next to **Input Parameters**, and perform the following tasks:
    
    1. Enter a variable name in the **Key** field.
    2. Enter the variable value in the **Value** field.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
        
        Note
        
        Beginning Summer '21, you can pass a session variable as a value using the `{Session.var}` context variable. See [Add Session Variables to a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_session_variables_to_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, set attributes available from a component, or store values from data sources or external systems to access globally on a Flexcard. For example, set an API key or track pagination. Use the merge field {Session.var} to parse the value.").
8. (Optional) To configure other options common among all action properties, see [Flexcards Action Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_properties.htm&release=264.0.0&type=5 "For the managed package runtime, Action element properties are configurable from the Properties panel in the Flexcard Designer when you select an Action element. With the Action element, create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.").
9. Configure the event listener that performs an action when the event is fired. See [Add an Event Listener to a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_event_listener_to_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, add an event listener that listens for an event fired from a component and performs an action in response. With a Pubsub Event, listen for an event from another component, such as another Flexcard on the same Lightning page. With a Custom event, listen for an event fired from a child Flexcard or from an element on the card.").