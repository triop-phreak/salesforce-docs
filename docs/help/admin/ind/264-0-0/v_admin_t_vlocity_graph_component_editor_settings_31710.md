---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf46883691adc4145f888f67521236240f14795ddd5f730387cf1a842c59c37b
title: Vlocity Graph Component Editor Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_vlocity_graph_component_editor_settings_31710.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_vlocity_graph_component_editor_settings_31710.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9510131fc302ec0faab78e290228827c14397f193fa7a09a6a0fc466fc80a06
description: Settings in the Vlocity Graph Component Editor that you can change are listed here, including the number of nodes and the number of relationship degrees.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Vlocity Graph Component Editor Settings

Settings in the Vlocity Graph Component Editor that you can change are listed here, including the number of nodes and the number of relationship degrees.

**Root Object**

By default the Vlocity Graph component uses the Id of the record associated with the page as the root object. For example, if the Vlocity Graph component is part of the Contacts page, the Vlocity Graph component generates a graph based on the current Contact.

To choose a specific record as the root object for the Vlocity Graph component, make sure the **Record Id Type** is set to **Context Aware Record Id**, and enter a **Record Id**. For example, to display a static org chart of a company's top leadership, you can specify the Id of the CEO Contact and then adjust the depth (**numberOfDegrees** setting) enough to include all high-level executives.

**Number of Nodes**

Change the **numberOfNodes** setting to limit the number of nodes that a Relationship graph can display.

**Number of Degrees**

Change the **numberOfDegrees** setting to specify the depth (number of degrees) of relationships that a Relationship graph can display. This setting doesn't apply to Timeline graphs.

For example, in a graph of Contact nodes, a value of 1 displays only the Contacts having direct relationships to the main Contact. A value of 2 adds the Contacts having relationships to the first-degree Contacts, even if they have no direct relationship to the main Contact.

**Timeline Direction**

By default, Timeline graphs show the past to the present from left to right. To reverse the display and show the present on the left, select the **Right to left** checkbox.

**Apex Class that Retrieves a Record Id**

By default, the **Record Id Type** is set to **Context Aware Record Id**, which specifies that the Vlocity Graph component uses the Id of the record associated with the page as the root object.

You can use an Apex class to provide a record Id:

1. Set the **Record Id Type** to **Custom Record Id**.
2. Specify the name of an Apex class in the **Custom Record Id Class Name** field.
3. Specify the name of a method in the Apex class in the **Custom Record Id Method Name** field.

The Apex class must implement VlocityOpenInterface2. Its method must return a record Id that is valid for one of the node types in the graph. For an example, see Example Custom Record Id Class.