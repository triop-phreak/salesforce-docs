---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e9856b31aa54099e0a59b40a84f7017f97bf7f9709fa420f2d3009ba6c56742
title: Add Fields to a Relationship Graph Node
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_add_fields_to_a_relationship_graph_node_32658.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_add_fields_to_a_relationship_graph_node_32658.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05b5109d97eae7d29a8785ffa5e9f5daac6e965a2fee360c6550ca32977a575f
description: Administrators can enable relationship graph nodes to display additional fields, such as age or address. The displayed fields can vary based on the object type—Contact, Account, and Household.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add Fields to a Relationship Graph Node

Administrators can enable relationship graph nodes to display additional fields, such as age or address. The displayed fields can vary based on the object type—Contact, Account, and Household.

By default, only the party name and title will appear in a relationship graph node.

To add additional data elements, add fields to the following appropriate field set:

- Contact object: vlocity\_ps\_\_ContactNodeElements field set
- Account object: vlocity\_ps\_\_AccountNodeElements field set
- Household object: vlocity\_ps\_\_HouseholdNodeElements field set

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The Household field set is found by going to **Setup** > **Create** > **Objects** and clicking on **Household**.

If the above field set is missing for an object, simply create a new field set with that name. For example, if you navigate to the Account Field Sets page and cannot find a field set with the API name of "vlocity\_xxx\_\_AccountNodeElements", follow these steps:

1. Click the **New** button.
2. Set **Field Set Label** to Relationship Graph Additional Fields.
3. Set **Field Set Name** to AccountNodeElements.
4. Set **Where is this used?** to On the Vlocity Relationship Graph to define the additional fields to show on Account parties.
5. Then use the Field Set Editor to add the additional fields that you want to display in the graph.
    
    You do not need to add the default fields into the field sets, only the additional fields that you want to display. It is possible to add a large number of fields, but you will want to limit the number of fields that you show to ensure the graph remains usable. The fields that you add must be fields of the Account, Contact or Household. Fields from records related to the Account, Contact or Household cannot be shown in the Relationship Graph.