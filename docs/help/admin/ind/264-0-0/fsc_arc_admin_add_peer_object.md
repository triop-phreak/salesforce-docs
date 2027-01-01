---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90b9be0e63bd40e92f7bf9e658af73fa53a8498a5e439f5b598646e85bb2a976
title: Add Peer Objects to an ARC Relationship Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_arc_admin_add_peer_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_arc_admin_add_peer_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69f37c42d9dd84d4b7287fef301f284f7a10952c4945ae0bc33ec8ede9db88a5
description: On one node on an ARC Relationship Graph you can show fields from two objects that have a one-to-one lookup relationship with each other.
products:
  - Manufacturing
release: "264"
---
# Add Peer Objects to an ARC Relationship Graph

On one node on an ARC Relationship Graph you can show fields from two objects that have a one-to-one lookup relationship with each other.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.arc_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Actionable Relationship Center (ARC). Then learn about how your product handles permissions and how to assign them.">View supported product editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1155e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1155e65 ">To add peer objects on ARC graphs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1155e65 ">
              <span>
                <a href="https://help.salesforce.com/s/articleView?id=ind.arc_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Actionable Relationship Center (ARC). Then learn about how your product handles permissions and how to assign them.">View
                  permissions information.</a>
              </span>
            </td>

          </tr>
        </tbody>
      </table>

There’s a hard limit on the total number of custom fields allowed per object. If you have objects that have more than the maximum number of fields that an object can hold, and use peer objects with a one-to-one lookup relationship to hold those fields, you can show those fields in a single node on an ARC Relationship Graph.

When **Show Peer Objects** is turned on, only records that have a one-to-one lookup relationship between the Node Object and the Peer Object are shown on the ARC Relationship Graph. If a record that matches the node object doesn’t have a one-to-one lookup relationship to the Peer object, then it’s not shown in the graph.

For example, you can configure a node where Asset object is the node object and Vehicle object is the peer object, and they share a one-to-one lookup relationship. If an asset record is not related to a vehicle record through a one-to-one lookup relationship, then the asset record doesn’t display on the ARC Relationship Graph.

To show records that match only the node object, create a new child node on the ARC Relationship Graph and don’t turn on **Show Child Records**.

1. From Setup, in the Quick Find box, enter Actionable Relationship Center, and then select **Actionable Relationship Center**.
2. Click **New Relationship Graph** or edit an existing graph.
3. Create a new node or select an existing node.
4. On the Properties tab, turn on **Add Peer Object**.
    
    ![Add Peer Object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/arc_peer_object_setup.PNG)
5. In the **Peer Object** dropdown, select a peer object.
6. In the **Peer Object Lookup Field**, select a field from the peer object that points to the node object.
7. Configure the fields on the Properties tab.
8. Click the **Display** tab to select fields from the node object and the peer object to show on the ARC Relationship Graph.
    1. In Card Information, click **Select an Option** to select a field to show on the card. node object fields display first.
        
        ![Display object record fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/arc_peer_object_select_object_fields.png)
    2. Scroll through the list to view and select Peer Object fields.
        
        ![Add peer object record fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/arc_peer_object_select_peer_fields.png)
    3. To select and show up to four fields, click Add Field.
9. Click the **Actions** tab to add record actions from the node object and the peer object to show on the ARC Relationship Graph.
    1. In Peer Record Actions, click **Select an Item**, and select up to four peer record actions.
10. Save your changes.

#### See Also

- [_Extend Salesforce with Clicks, Not Code_: Object Relationships Overview](https://help.salesforce.com/s/articleView?id=platform.overview_of_custom_object_relationships.htm&type=5&language=en_US)
- [_Extend Salesforce with Clicks, Not Code_: Custom Fields Allowed Per Object](https://help.salesforce.com/s/articleView?id=platform.custom_field_allocations.htm&type=5&language=en_US)