---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45a7926f50cfb474596caf865e83d7afd2276165bb71423c315e8e4d2dadc73f
title: Create a Cross-Object Field History Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/industries_cross_object_history_create_graph.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.industries_cross_object_history_create_graph.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69d3a123821135830eb364216c6fe2b9a40c82ac5e08e7f3ce61e1d4f2547f38
description: Create a graph to show how records relate to each other.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Cross-Object Field History Graph

Create a graph to show how records relate to each other.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d570e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e73 ">To create an Cross-Object Field History Graphs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d570e73 ">
              <p>FSC Sales</p>
              <p>FSC Comprehensive</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d570e73 ">To view the change history in the record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d570e73 ">
              <p>Cross-Object Field History User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Access Actionable Relationship Center</p>
            </td>

          </tr>
        </tbody>
      </table>

Enable the [Field History Tracking](https://help.salesforce.com/s/articleView?id=xcloud.tracking_field_history_for_standard_objects.htm&type=5&language=en_US) for objects.

1. In Setup, find and select **Cross-Object Field History Graphs**.
2. Click **New Graph**.
3. Under Default Templates, select **New**, and then click **Create Graph**.
4. Specify the Graph Properties.
    1. Enter a label and a unique developer name. When you add the Cross-Object Field History component to a record page, the label displays in the list of available graphs.
        
        The developer name can only contain underscores and alphanumeric characters. It must be unique, begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.
    2. Save the graph.
5. Click the root node on the graph and complete the root node fields on the Properties tab.
6. Select an Object, for example, Account.
7. Add up to 5 child nodes to the relationship graph: Below the root node, click the plus icon.
8. You can add up to 4 levels of relationship for a node.
9. Complete the child node fields on the Properties tab.
    1. Select an Object, for example, Contact.
    2. Select the **One-to-many** relationship type and then select a Parent Node Lookup Field. The lookup field is a field from the node object (for example, Contact) that points to the parent node object (for example, Account).
        
        One-to-many relationship type is a lookup relationship that links two objects together. In many-to-many relationship type, each record of one object can be linked to multiple records from another object.
    3. Or, select **Many-to-many** relationship type and then select:
        
        - Junction Object: When modeling a many-to-many relationship, select a junction object to connect the two objects you want to relate to each other, for example, Contact.
        - Parent Node Lookup Field: A field from the junction object that points to the parent node object, for example, Account Name.
        - Object Lookup Field: Select a field from the junction object that points to this node’s object, for example, Contact.
10. To configure how the node is shown on the record page, click the **Display** tab,enter a label (for example, Contacts), and save your changes.
    
    When the Many-to-Many relationship type is selected, the node object and junction object fields appear in the sequence specified in the Cross-Object Field History Graph builder.