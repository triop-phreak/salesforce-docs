---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8e04955b3dbb085b2f489046bb9beadec45cbc79000476e57b655bccc99a440
title: Party-Bound Relationship Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_party_bound_relationship_graphs_32055.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_party_bound_relationship_graphs_32055.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08aca2bafe17f3efd5d7c1ce7967ba0f8b7c76ea269e23409da2e90276c4fd82
description: It's important to understand your clients' key relationships. Using the Vlocity party model, you can build a relationship graph to visualize important connections between any person, organization, or household. You can make connections between customers, partners, and prospects to identify key people and new business.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Party-Bound Relationship Graphs

It's important to understand your clients' key relationships. Using the Vlocity party model, you can build a relationship graph to visualize important connections between any person, organization, or household. You can make connections between customers, partners, and prospects to identify key people and new business.

Vlocity comes preconfigured with common party relationship types. For example, Vlocity already includes relationship types to connect a company and its CEO or a franchisor and its franchisee. You can customize and extend these relationship types.

Vlocity supports the following objects as Party objects:

- Account
- Contact
- Household

When a new Party object record is created, the record has a corresponding record in the Party\_\_c object, which links to the newly created record.

**Simple Relationship Graph**

![Simple relationships graph](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_simplerelationshipgraph.png)

You can link shareholders to operating companies, clients to referral sources, or family members to households. You can add new relationships directly from the relationship graph.

**More Complex Relationship Graph**

![Complex relationships graph](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_complexrelationshipgraph.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The relationship graph shows party relationships, not product relationships. For more information about product relationships, see Product Relationships OverviewProduct Relationships Overview.

- **[Configure the Party Model Custom Setting](https://help.salesforce.com/s/articleView?id=ind.v_admin_configure_the_party_model_custom_setting.htm&release=264.0.0&type=5)**  
    The relationship graph requires system administrators to manually set a custom setting to specify whether Party model​Salesforce Industries Communications, Media, and Energy Party Model records are created.
- **[Go to the Relationship Graph](https://help.salesforce.com/s/articleView?id=ind.v_admin_go_to_the_relationship_graph_32121.htm&release=264.0.0&type=5)**  
    To view relationships, go to a Contact, Account, or Household record. Scroll down to the Relationships section to see the relationship graph.
- **[Add Party Relationships to the Relationship Graph](https://help.salesforce.com/s/articleView?id=ind.v_admin_add_party_relationships_to_the_relationship_graph_32132.htm&release=264.0.0&type=5)**  
    To add party relationships to the relationship graph:
- **[View Party Relationship Details](https://help.salesforce.com/s/articleView?id=ind.v_admin_view_party_relationship_details_32175.htm&release=264.0.0&type=5)**  
    To see details for a relationship, hover over the relationship label—for example, Attorney. A sentence appears, describing the relationship—for example, "Andrew Henry is an Attorney for Reed Flowers."
- **[Edit Party Relationships](https://help.salesforce.com/s/articleView?id=ind.v_admin_edit_party_relationships_32185.htm&release=264.0.0&type=5)**  
    To edit party relationships, a user must have at least read access to the PartyId\_\_c field on the Account object.
- **[Remove Party Relationships From the Relationship Graph](https://help.salesforce.com/s/articleView?id=ind.v_admin_remove_party_relationships_from_the_relationship_graph_32206.htm&release=264.0.0&type=5)**  
    To remove party relationships directly from the relationship graph:
- **[Configure Relationship Graph Properties](https://help.salesforce.com/s/articleView?id=ind.v_admin_configure_relationship_graph_properties_32222.htm&release=264.0.0&type=5)**  
    Vlocity supports the following objects as Party objects:
- **[Limit the Levels Within the Relationship Graph](https://help.salesforce.com/s/articleView?id=ind.v_admin_limit_the_levels_within_the_relationship_graph_32383.htm&release=264.0.0&type=5)**  
    The Relationship Graph shows a graph of all party model records associated with accounts and contacts. You can limit the levels displayed to display the relationship graph only at certain levels, regardless of the party records with the record.
- **[Create a New Party Relationship Type](https://help.salesforce.com/s/articleView?id=ind.v_admin_create_a_new_party_relationship_type_32427.htm&release=264.0.0&type=5)**  
    To create a new party relationship type:
- **[Edit a Party Relationship Type](https://help.salesforce.com/s/articleView?id=ind.v_admin_edit_a_party_relationship_type_32527.htm&release=264.0.0&type=5)**  
    To edit an existing party relationship type:
- **[Set Up Multiple Relationship Graphs](https://help.salesforce.com/s/articleView?id=ind.v_admin_set_up_multiple_relationship_graphs_32544.htm&release=264.0.0&type=5)**  
    Administrators can set up multiple types of relationship graphs. Users can toggle between relationship graphs.
- **[Add Fields to a Relationship Graph Node](https://help.salesforce.com/s/articleView?id=ind.v_admin_add_fields_to_a_relationship_graph_node_32658.htm&release=264.0.0&type=5)**  
    Administrators can enable relationship graph nodes to display additional fields, such as age or address. The displayed fields can vary based on the object type—Contact, Account, and Household.
- **[Party Creation Error Logging](https://help.salesforce.com/s/articleView?id=ind.v_admin_party_creation_error_logging_32699.htm&release=264.0.0&type=5)**  
    Party creation can fail silently if the logged-in user does not have write access to the Party object. To detect this problem, enable logging of party creation. When logging is enabled and party creation fails, an error containing the details is logged in the VlocitySystemLogEntry\_\_c custom object.