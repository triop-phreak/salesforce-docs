---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cf2a616de881fb62ff8b44c9adecfebcceffeece52477e0c0c299ec9eaa6847
title: Customize ARC Nodes using Flexcards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_arc_use_flexcards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_use_flexcards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af3b32d3d9ebc33ce51c9c24b133a2cb9abdcfaf2518e8dd920fa0aac4f482b3
description: Use Flexcards to show your users at-a-glance contextual information and provide them with access to relevant tasks for the data in an ARC graph. In Omnistudio, the drag-and-drop elements let you build Flexcards quickly to show your users contextual information in an at-a-glance format and provide them with access to relevant tasks for the data in an ARC graph.
products:
  - Manufacturing
release: "264"
---
# Customize ARC Nodes using Flexcards

Use Flexcards to show your users at-a-glance contextual information and provide them with access to relevant tasks for the data in an ARC graph. In Omnistudio, the drag-and-drop elements let you build Flexcards quickly to show your users contextual information in an at-a-glance format and provide them with access to relevant tasks for the data in an ARC graph.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.arc_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Actionable Relationship Center (ARC). Then learn about how your product handles permissions and how to assign them.">View supported product editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1648e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1648e65 ">To customize ARC nodes using Flexcards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1648e65 ">
              <p>
                <span>
                  <a href="https://help.salesforce.com/s/articleView?id=ind.arc_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Actionable Relationship Center (ARC). Then learn about how your product handles permissions and how to assign them.">View
                    permissions information.</a>
                </span>
              </p>
              <p>AND</p>
              <p>Omnistudio Admin permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Omnistudio User
                permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-actionable_relationship_center-264-0-0-production-enus/b3dc85ea-9cbc-41d3-8c08-d1aed25cf07a/images/icon_note.png)

Note To use this feature, you must have an Omnistudio license and build Flexcards in Omnistudio.

When building Flexcards in Omnistudio, the recommended maximum size is 22.2 rem (355 pixels) so the card details show on the ARC graph.

1. From Setup, in the Quick Find box, enter Actionable Relationship Center, and then select **Actionable Relationship Center**.
2. Click **New Relationship Graph** or edit an existing graph.
3. Create a node or select an existing node.
4. Click the **Display** tab.
5. Select **Use Flexcard** to show the node in a Flexcard.
6. (Optional) In **Exposed Attributes** enter a configurable public property as JSON.
    
    For example, you can set a limit on the number of Account records shown on your Flexcard. If the variable is `AccountRecordLimit`, to limit the records shown to 5, enter {"AccountRecordLimit": 5}. For multiple properties, separate key/value pairs with a comma, such as {"AccountRecordLimit": 5, "Greeting": "Hello"}.

#### See Also

- [_Salesforce Help_: FlexCards](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards.htm&type=5&language=en_US)
- [Create a Relationship Graph in Actionable Relationship Center](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_relationship_graph.htm&release=264.0.0&type=5 "Show how records relate to each other.")
- [_Salesforce Help_: Create a Public Property for a FlexCard LWC in the FlexCard Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_public_property_for_a_flexcard_lwc_in_the_flexcard_designer.htm&type=5&language=en_US)