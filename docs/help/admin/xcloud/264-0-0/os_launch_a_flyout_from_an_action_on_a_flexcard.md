---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e32eeaf3761b1fd48ad92c991233858bf92ee1a13c9415e55f20f032061a24f
title: Launch a Flyout from an Action on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_launch_a_flyout_from_an_action_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_launch_a_flyout_from_an_action_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45e85201b0eb3d432c8c076020143d0aa779e59e2f2b47408c56d0e0039a0424
description: For the managed package runtime, create a flyout to display additional information when a user clicks an action on a Flexcard. For example, a Flexcard that displays Account information can display the Primary Contact's name and email address in a flyout.
products:
  - Omnistudio
release: "264"
---
# Launch a Flyout from an Action on a Flexcard (Managed Package)

For the managed package runtime, create a flyout to display additional information when a user clicks an action on a Flexcard. For example, a Flexcard that displays Account information can display the Primary Contact's name and email address in a flyout.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From the Flexcard Designer, drag an **Action** element into a state.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important
    
    Don’t embed the same component in more than one Flexcard. See [Fix Cyclic Redundancy When Embedding Flexcard Components (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_fix_cyclic_redundancy_when_embedding_flexcard_components.htm&release=264.0.0&type=5 "For the managed package runtime, when you embed components, such as flyouts, Custom LWCs, and child Flexcards, check that components are not called multiple times. If you add components that call themselves or call other components embedded inside components, you may create cyclic redundancy causing events to continuously fire in your browser, exceeding your maximum call size stack.").
2. Select **Flyout** from the **Action Type** dropdown.
3. From the **Flyout Type** dropdown, select the type of component to display in the flyout:
    - [Child Card](https://help.salesforce.com/s/articleView?id=xcloud.os_embed_flexcard_inside_another_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, embed a reusable Flexcard as a child inside another Flexcard. The child Flexcard can have its own data source. Or, the parent can override the child's data source with its own data source. The parent can also pass specific data to the child, such as its recordId to use as the child's contextId.")
    - [Custom LWC](https://help.salesforce.com/s/articleView?id=xcloud.os_embed_a_custom_lwc_inside_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, embed a custom LWC, a child Flexcard, or an Omniscript in a Flexcard, and add custom styling and functionality. For example, if you have a carousel component, you can embed it in a Flexcard and then configure its attributes.")
    - [Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_launch_an_omniscript_from_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, launch an Angular or LWC Omniscript from an Omniscript Action element on a Flexcard. For example, launch a form that updates Account information based on the account Id passed from the Flexcard to the Omniscript.")
4. Click into the **Flyout** field and select a component that is to display in your flyout.
    
    The component must be active to select it from the list of available components.
5. To use the data source from the parent Flexcard instead of using the child Flexcard’s data source, click into **Data Node** and select the data to send to the child:
    - **{records}**: Send all data.
    - **{records\[#\]}**: Send all data of a specific record. For example, `{records[0]}` and `{records[1]}` are the first two records.
    - **{record}**: Send only the current record's data, such as when **Repeat Records** is disabled in the Setup panel so that only one record is returned. Deselect **Repeat Records** only to make a Chart or Datatable display one record. For all other elements, **Repeat Records** is required for displaying even one record.
    - **{record.FieldName}**: Send a record object. For example, if {record.Product} is an object or array with additional data, select it. But if you want to send a data field, use the **Attributes** property
    - **{record.attributes}**: Send all **Attributes** for the current record.
6. To set attributes available from the flyout's component to use on the child component, click **\+ Add New** next to **Attributes**.
    1. Enter the name of an attribute in the **Key** field, such as ContextId from an Omniscript component whose ContextId must be passed to the Flexcard.
    2. Click into the **Value** field, and select a merge field, such as {Id}. You can also enter a supported [context variable](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_context_variables.htm&release=264.0.0&type=5 "For the managed package runtime, global and local context variables are available to a Flexcard to provide context to data sources, actions, and other components. All variables are case sensitive.") or plain text.
        
        To access the attribute in the child component, use the `{Parent}` [context variable](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_context_variables.htm&release=264.0.0&type=5 "For the managed package runtime, global and local context variables are available to a Flexcard to provide context to data sources, actions, and other components. All variables are case sensitive.") in supported fields. For example, enter {Parent.Id} in the child component's data source Input Map **Value** field to use the parent's AccountId as the child's ContextId.
        
        The **Value** field supports concatenated strings, including a combination of plain text and supported merge fields. For example, {Parent.type} > {Name}.
7. To select whether to display the flyout as a window or popover, use the optional **Open Flyout In** dropdown.
    
    When enabling a flyout as a clickable event on an element, this feature defaults to **Modal** and is disabled because popover positioning can’t be controlled.
8. To reset the component to its load state when the flyout closes, select the optional **Reset Component On Close**.
9. To enable the component to load before it's clicked, check the optional **Preload Flyout Component**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note Preloading a flyout with an embedded component can cause visual anomalies, such as incorrect sizing of embedded components in the modal. Sizing problems can occur because the modal isn't visible yet. If you experience such problems, disable **Preload Flyout Component**.
10. To configure other options common among all action properties, see [Flexcards Action Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_properties.htm&release=264.0.0&type=5 "For the managed package runtime, Action element properties are configurable from the Properties panel in the Flexcard Designer when you select an Action element. With the Action element, create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.").
11. To enable users to close the modal from an action inside the modal, see [Close a Flexcard Flyout Modal from an Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_close_a_flexcard_flyout_modal_from_an_action.htm&release=264.0.0&type=5 "For the managed package runtime, enable users to close a Flyout from an actionable element inside the modal. Add a custom event action with the closemodal event to your child Flexcard, custom LWC, or Omniscript flyout.").

What’s next: To style your action element, click **Style** to open the Style panel. See [Flexcards Action Style Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_style_properties.htm&release=264.0.0&type=5 "For the managed package runtime, configure style properties specific to the Action element from the Style panel in the Flexcard Designer.").

- **[Close a Flexcard Flyout Modal from an Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_close_a_flexcard_flyout_modal_from_an_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable users to close a Flyout from an actionable element inside the modal. Add a custom event action with the `closemodal` event to your child Flexcard, custom LWC, or Omniscript flyout.
- **[Fire an Event to Automatically Close a Flyout Modal (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_fire_an_event_to_automatically_close_a_flyout_modal.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable a flyout modal to close after a task is complete. For example, close a modal after a user updates an Omniscript from a flyout.