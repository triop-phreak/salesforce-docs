---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bc027d53f7a2791508a185f8b1939d579a4511ecbc7e21ab273a3581a7daad4
title: Add an Action to Update Field Values on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_an_action_to_update_field_values_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_action_to_update_field_values_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f681030eab22d2266dd8cf3cabfafeb445ca9e0841a77adb5e9911fa1a043f5f
description: For the managed package runtime, with a Card Action, create an action that updates specific field values on a Flexcard. For example, allow your customer service reps to update the status of a case to closed when the case is resolved.
products:
  - Omnistudio
release: "264"
---
# Add an Action to Update Field Values on a Flexcard (Managed Package)

For the managed package runtime, with a Card Action, create an action that updates specific field values on a Flexcard. For example, allow your customer service reps to update the status of a case to closed when the case is resolved.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From the Flexcard Designer, drag an **Action** element into a state.
2. Select **Card** from the **Action Type** dropdown.
3. From the **Type** dropdown, select **Set Values**.
4. To add the fields to update, in the **Set Values** section, click **\+ Add New**.
5. In the **Key** field, enter the name of a field returned from a data source. Or enter a session variable to update, such as {Session.time}. See [Flexcards Context Variables](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_context_variables.htm&release=264.0.0&type=5 "For the managed package runtime, global and local context variables are available to a Flexcard to provide context to data sources, actions, and other components. All variables are case sensitive.").
6. In the **Value** field, enter a new field value as a string or merge field, such as New Value or **{Name}**.
7. (Optional) To configure other options common among all action properties, see [Flexcards Action Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_properties.htm&release=264.0.0&type=5 "For the managed package runtime, Action element properties are configurable from the Properties panel in the Flexcard Designer when you select an Action element. With the Action element, create an action to launch an Omniscript, navigate to a web page or application, display a flyout, fire an event, and more.").

What’s next: To style your action element, click Style to open the Style panel, and see [Flexcards Action Style Properties (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_action_style_properties.htm&release=264.0.0&type=5 "For the managed package runtime, configure style properties specific to the Action element from the Style panel in the Flexcard Designer.").