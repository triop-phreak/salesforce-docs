---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99e829d61b0fc471e30f1cf60f5c4642cc5256b11a70eded4705d7c1b663deac
title: Show Fields from Multiple Objects on One ARC Node
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_arc_show_fields_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_show_fields_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad84d522bfffc22ec7553323a53d8ead65c010f24a5b0d7420c32c8788326593
description: On an ARC Graph node, show fields from objects that share a lookup relationship to the node object. Find the objects that have a lookup relationship to the node object on the Display tab in the show field picklist.
products:
  - Manufacturing
release: "264"
---
# Show Fields from Multiple Objects on One ARC Node

On an ARC Graph node, show fields from objects that share a lookup relationship to the node object. Find the objects that have a lookup relationship to the node object on the Display tab in the show field picklist.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.arc_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Actionable Relationship Center (ARC). Then learn about how your product handles permissions and how to assign them.">View supported product editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4317e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4317e65 ">To configure ARC graphs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4317e65 ">
              <span>
                <a href="https://help.salesforce.com/s/articleView?id=ind.arc_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Actionable Relationship Center (ARC). Then learn about how your product handles permissions and how to assign them.">View
                  permissions information.</a>
              </span>
            </td>

          </tr>
        </tbody>
      </table>

Showing fields from multiple objects on one node gives your users more information about their clients in one, unified view.

1. From Setup, in the Quick Find box, enter Actionable Relationship Center, and then select **Actionable Relationship Center**.
2. Click **New Relationship Graph** or edit an existing graph.
3. Create a node or select an existing node.
4. Click the **Display** tab.
    1. Under Card Information, for Show Field, select a related object.
5. Configure the ARC graph and save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/images/icon_example.png)

Example In Financial Services, you can create an ARC graph to show your users important details about a person, using the person account object. Then you can add a node that shows the financial accounts for the person. This graph can help your users know to which household each financial account is related. On the Financial Account node, select Household object, and then select Account Name.

![ARC display tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/resources-product/images/feature_arc/arc_display_tab.png)

#### See Also

- [_Salesforce Help_: Object Relationships Overview](https://help.salesforce.com/s/articleView?id=platform.overview_of_custom_object_relationships.htm&type=5&language=en_US)
- [Create a Relationship Graph in Actionable Relationship Center](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_relationship_graph.htm&release=264.0.0&type=5 "Show how records relate to each other.")