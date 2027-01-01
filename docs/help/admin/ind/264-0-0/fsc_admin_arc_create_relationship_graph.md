---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1a868601b1b7dd3d95cce6f777634780dd82c7db6a2bb178df2cdc788a8109e
title: Create a Relationship Graph in Actionable Relationship Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_arc_create_relationship_graph.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_relationship_graph.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38f05ada9b6e1118512b10d1da496358ed089df40d7aa8f85e6206b15bfd7747
description: Show how records relate to each other.
products:
  - Manufacturing
release: "264"
---
# Create a Relationship Graph in Actionable Relationship Center

Show how records relate to each other.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.arc_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Actionable Relationship Center (ARC). Then learn about how your product handles permissions and how to assign them.">View supported product editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3377e65">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3377e65 ">To create a relationship graph in ARC:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3377e65 ">
              <span>
                <a href="https://help.salesforce.com/s/articleView?id=ind.arc_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Actionable Relationship Center (ARC). Then learn about how your product handles permissions and how to assign them.">View
                  permissions information.</a>
              </span>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Actionable Relationship Center, and then select **Actionable Relationship Center**.
2. Click **New Relationship Graph**.
3. Select a graph template and click **Create Graph**.
    
    - Default Templates: Included in your Salesforce org.
    - Custom Templates: Created by you.
    - Installed Templates: Created by a third party.
    
    ![New ARC Relationship Graph](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/arc_new_relationship_graph.PNG)
4. Specify the Graph Properties.
    1. Enter a label, for example, Business Accounts, and a unique developer name.
        
        When you add the ARC Relationship Graph component to a record page, the label shows in the list of available graphs.
    2. To save the graph configuration as a custom template to use later, select **Set as Template**.
    3. Select a graph display type.
        
        - **Horizontal Hierarchy** is the default view on a record page. When a user clicks a node, new nodes appear from left to right.
        - **Vertical Hierarchy** shows nodes vertically on a record page. When a user clicks a node, new nodes appear from top to bottom.
    4. To enable users to customize graphs, turn on Customize Views.
        
        When Customize Views is turned on, users can change the objects that appear in the graph, apply filters to show records based on certain criteria, sort records, and save custom views with applied filters.
5. Click the root node on the graph and on the Properties tab, add the details of the root node.
    1. Select an object, for example, Account.
    2. In Sort By, select the order to sort the records in the node.
    3. Select a node configuration.
        
        - Default: Save the configuration as a template for other node configurations of the same object.
        - Linked: Use the Default node configuration of the target object.
        - Custom: Create a unique object node configuration or create a terminal node.
        
        ![ARC root node properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/arc_root_node_properties.PNG)
6. Add child nodes to the relationship graph. Under the root node, click the plus icon.
7. On the Properties tab, add the details of the child node.
    1. Select an object, for example, Contact.
    2. If necessary, select a peer object.
        
        Select an object with a one-to-one lookup relationship to the node object. You can select fields on the object and peer object to show on the node.
    3. If necessary, select **Show Child Records**.
        
        Show all of the object records and its child records in one node on the ARC graph. To enable this setting, you can have only 1 child node on the object.
        
        ![Show peer objects show all child records](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/arc_peer_and_all_child_records.PNG)
    4. Select **One-to-Many** relationship type and then select a Parent Node Lookup field.
        
        The lookup field is a field from the node object (for example, Contact) that points to the parent node object (for example, Account).
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/images/icon_tip.png)
        
        Tip The one-to-many relationship type allows each record of one object to be linked to multiple records from another object. Many-to-many relationship type allows each record of one object to be linked to multiple records from another object, and vice versa. The many-to-one relationship type uses a lookup relationship to link many records from an object to a single record from another object.
    5. OR, select **Many-to-Many** relationship type, and then specify the objects and fields.
        
        - Junction Object: When you model a many-to-many relationship, select a junction object to connect the two objects you want to relate to each other, for example, Contact.
        - Parent Node Lookup Field: Select a field from the junction object that points to the parent node object, for example, Account Name.
        - Object Lookup Field: Select a field from the junction object that points to this node’s object, for example, Contact.
        
        ![ARC relationship type many to many](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/arc_many_to_many.PNG)
    6. OR, select **Many-to-One** relationship type, and then select a lookup field on the parent node.
        
        The lookup field is a field from the node object, for example, Contact, that points to the parent node object, for example, Account.
    7. To determine the records that are collected in the node, click **Filters**.
        
        - Select what the filter applies to, either **Object**, **Junction**, or **Peer**.
        - In Field, click **Select an Option** and choose a field on the node object to filter by.
        - In Operator, click **equals** and select how to filter the field.
        - In Value field, enter a value to apply the filter.
        - To save your filter. click **Done**.
            
            ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/images/icon_tip.png)
            
            Tip Use filter logic if you add more than 1 filter.
        
        ![ARC apply filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/arc_related_accounts_node.png)
    8. Select a Node Configuration.
8. To configure how the node appears on the record page, click the **Display** tab.
    1. Enter a label, for example, Contacts.
    2. If necessary, select **Use flexcard for this Node** and select a Flexcard.
        
        Use Flexcards to show your users contextual information in an at-a-glance format and give them access to relevant tasks for the data in an ARC graph. To use this feature, you need an Omnistudio license and build your Flexcards in Omnistudio.
    3. If necessary, select to **Show Duplicate Records**.
        
        Duplicate records only display for the many-to-many relationship type. When you select this option, duplicate records collapse into a single record card when the graph loads on a record page.
        
        For Unique Identifying Field, select an identifying field that's used to differentiate between junction objects. Then, enter a Field Label.
    4. Under Card Information, for Show Field, select the card fields to that you want to show.
    5. If necessary, select **Customize field labels** and update the field labels based on the needs of your users.
        
        Enter a label.
    6. To select and show up to 4 fields, click **Show Field**.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/images/icon_tip.png)
        
        Tip When you select many-to-many relationship type, the node object and junction object fields appear in the order that you select in the ARC graph builder.
        
        However, when you select many-to-many relationship type and show duplicate records, fields from the node object appear first, followed by the junction object, regardless of the order that you select in the graph builder.
    7. Save your changes.
        
        ![ARC display tab configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/arc_display_configuration.PNG)
9. To configure the ability for a user to respond to new information, click the **Actions** tab.
    
    You can create and add custom buttons, and then add the buttons to your ARC object nodes.
    
    Show your users action labels that are most relevant to them by customizing the label. The label is visible  when the user clicks the action menu on an ARC node. To use the default label, leave the field blank.
    
    1. In Object Actions, click **Select an Option** and select one object action.
    2. In Record Actions, enter a label for the record actions section on the ARC graph. The default label is Record Actions.
    3. In Record Actions, click **Select an Option** and select up to four record actions.
    4. In Junction Actions, enter a label for the junction actions section on the ARC graph. The default label is Junction Actions.
    5. In Junction Actions, click **Select an Option** and select up to 4 junction object actions.
        
        Junction actions are available for only the many-to Many relationship type.
    6. In Peer Record Actions, enter a label for the peer record actions section on the ARC graph. The default label is Peer Record Actions.
    7. In Peer Record Actions, click **Select an Item** and select up to 4 peer record actions.
    8. To add an Omniscript action, click **Select an Option** in an Action menu, and select **Omniscript**. Configure the Omniscript and save your changes.
        
        ![ARC actions tab configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/arc_actions_tab.PNG)
10. Save your changes.
11. Similarly, add more child nodes.
12. To delete a node, select a node on the graph and click the delete icon.
    
    ![ARC delete a node.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/arc_delete_node.PNG)

#### See Also

- [_Salesforce Help_: Create a Many-to-Many Relationship](https://help.salesforce.com/s/articleView?id=platform.relationships_manytomany.htm&type=5&language=en_US)
- [_Salesforce Help_: Build Localized Component Labels and Attribute Values on Lightning Pages with Custom Labels](https://help.salesforce.com/s/articleView?id=platform.lightning_page_components_use_expressions_for_labels.htm&type=5&language=en_US)
- [Consolidate Duplicate Records in an ARC Graph](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_duplicate_records.htm&release=264.0.0&type=5 "When you build a node using the many to many relationship type, one record can exist on multiple junction objects. Select to collapse the duplicate records into a single record card when the graph loads on a record page.")
- [_Salesforce Help_: Custom Labels](https://help.salesforce.com/s/articleView?id=platform.cl_about.htm&type=5&language=en_US)
- [_Metadata API Developer Guide_: RelationshipGraphDefinition](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_relationshipgraphdefinition.htm)
- [Add Peer Objects to an ARC Relationship Graph](https://help.salesforce.com/s/articleView?id=ind.fsc_arc_admin_add_peer_object.htm&release=264.0.0&type=5 "On one node on an ARC Relationship Graph you can show fields from two objects that have a one-to-one lookup relationship with each other.")
- [View Parent and Child Records in One Node on an ARC Relationship Graph](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_view_child_records.htm&release=264.0.0&type=5 "When Show Child Records is enabled for a node, view the parent object record and its child records in a single, unified view.")
- [_Salesforce Help_: Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=platform.customize_enterprise.htm&type=5&language=en_US)