---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18dd72dc960ffd08abbe03322f1c3a79abf1aac480b456fc1dc15965129a874f
title: Configure a Members Node in Actionable Relationship Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_arc_create_members_node.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_members_node.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 495a10244e31772d8e3b701720fb7fb71829f75b13be0579f72eba0b6dd0fb47
description: Lists person accounts that fulfill a specified role for the selected account. For example, a person account can have a member relationship to a household account. The relationship (association type) is account-contact relationship, where the contact is a Person Account record.
products:
  - Financial Services
release: "264"
---
# Configure a Members Node in Actionable Relationship Center

Lists person accounts that fulfill a specified role for the selected account. For example, a person account can have a member relationship to a household account. The relationship (association type) is account-contact relationship, where the contact is a Person Account record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d199829e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199829e69 ">To create an ARC Relationship Graph:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199829e69 ">
              <p>Financial Services Cloud Extension OR FSC Sales</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Actionable Relationship Center, and then select **Actionable Relationship Center**.
2. Click **New Relationship Graph** or edit an existing graph.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important The Root Node object must be Account to configure the Member Node.
3. Click the plus icon to add a child node.
4. On the Properties tab, configure the node properties as follows:
    
     
    | Field Name | Field Value |
    | --- | --- |
    | Object | Person Account |
    | Relationship Type | Many-to-Many |
    | Junction Object | Account-Contact Relationship |
    | Parent Node Lookup Field | Account |
    | Object Lookup Field | Contact |
    
    ![ARC members node](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-product/images/feature_arc/arc_members_node.PNG)
5. Click **Done**. Configure the node Display and Actions tabs.
6. Save your graph.

#### See Also

- [Create a Relationship Graph in ARC](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_relationship_graph.htm&type=5&language=en_US)