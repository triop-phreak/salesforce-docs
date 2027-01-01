---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c73823b178c75c9cf98f7b9ce0399dcda0acb50b520c84c5712342136a80e4fc
title: Account Hierarchy Management Using ARC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_actionable_relationship_management_account_hierarchy_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_actionable_relationship_management_account_hierarchy_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc4dc8558c8010ea0155d2e5052b5b93588a7a1f94543cd424f41d45c6fd6391
description: Help users make more informed decisions regarding order agreements and pricing by displaying the complete hierarchy of entities that have relationships with each other. Move across the ARC graph horizontally to view objects and records in the upward and downward hierarchy, and track the anchor node path.
products:
  - Health
release: "264"
---
# Account Hierarchy Management Using ARC

Help users make more informed decisions regarding order agreements and pricing by displaying the complete hierarchy of entities that have relationships with each other. Move across the ARC graph horizontally to view objects and records in the upward and downward hierarchy, and track the anchor node path.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Visualize ARC graphs with bi-directional, horizontal navigation that render parent records (above the anchor node) and child records (below the anchor node). Set an anchor for the starting point of the graph that users can trace back from any point of the graph. Provide a concise view by adding configurations to collapse, sort, and filter records.

In Life Sciences, account hierarchy management is useful for a variety of reasons:

- Helps users like sales representatives make informed choices by providing visibility into complex organizational structures.
- Improves commercial operations for MedTech companies that have contracts with related entities. View the entities that qualify for downstream processes like pricing of a contract.
- Scales catalog management by providing visibility into product grouping and discounts, specific to an account or set of accounts.
- An updated account hierarchy improves rebate management by providing transparency around every order placed for a product.

- **[Configure the Anchor Node in a Graph Type](https://help.salesforce.com/s/articleView?id=ind.hc_admin_actionable_relationship_center_set_the_starting_point_of_the_graph_as_the_anchor_node.htm&release=264.0.0&type=5)**  
    To help users visualize the hierarchical structure of entities, create a graph type in the ARC Builder, and then assign an object as the starting point of the graph. This object is the anchor node. Add its child objects and select the field in each child object that has a lookup to its immediate parent node.
- **[Add the ARC Relationship Graph Component to a Record Page](https://help.salesforce.com/s/articleView?id=ind.hc_admin_actionable_relationship_center_add_the_arc_lightning_app_builder_component_to_a_record_page.htm&release=264.0.0&type=5)**  
    Help users view an ARC graph on the anchor node object’s record page by dragging the ARC Relationship Graph Lightning App Builder component onto an editable part of the page.
- **[View Account Hierarchy in Actionable Relationship Center](https://help.salesforce.com/s/articleView?id=ind.hc_actionable_relationship_center_user_account_hierarchy.htm&release=264.0.0&type=5)**  
    Easily find the starting point of a graph and view its related entities in upward and downward hierarchy using bi-directional navigation. View the corresponding records of each object, and filter records according to your requirements.
- **[Get a More Compact View of the ARC Graph](https://help.salesforce.com/s/articleView?id=ind.hc_actionable_relationship_center_user_get_a_more_compact_view_of_the_arc_graph.htm&release=264.0.0&type=5)**  
    Manage data by using a streamlined version of the ARC graph with the most relevant information in one place. Reduce the width of the containers, collapse detailed information into split containers, and filter and sort records within each object.
- **[Follow the Anchor Node Indicator Path](https://help.salesforce.com/s/articleView?id=ind.hc_actionable_relationship_center_user_anchor_node.htm&release=264.0.0&type=5)**  
    View and trace the anchor node path from any point in the graph using the anchor node icon.