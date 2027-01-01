---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1e006aff5bab02f4c95760c889da459b0e677a7a00338f40e80c7a1236db140
title: Configure a Related Accounts Node
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_arc_create_rel_accounts_node.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_rel_accounts_node.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b18978addaa906584d8be0ccb5c7ae20dd30b95f557ec936d65d6f4b33c81a3
description: Lists accounts that have non-hierarchical associations to the selected account. For example, a business account can have a peer relationship to another business that is an important supplier. The relationship (association type) is account-account relationship (peer).
products:
  - Financial Services
release: "264"
---
# Configure a Related Accounts Node

Lists accounts that have non-hierarchical associations to the selected account. For example, a business account can have a peer relationship to another business that is an important supplier. The relationship (association type) is account-account relationship (peer).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111090e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111090e69 ">To create an ARC Relationship Graph:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111090e69 ">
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
    
    Important The Root Node object must be Account to configure the Related Accounts Node.
3. Click the plus icon to add a child node.
4. On the Properties tab, configure the node properties as follows:
    
     
    | Field Name | Field Value |
    | --- | --- |
    | Object | Account |
    | Relationship Type | Many-to-Many |
    | Junction Object | Account-Account Relationship |
    | Parent Node Lookup Field | Account |
    | Object Lookup Field | Related-Account |
5. Click **Filter** and define the following filter criteria:
    
     
    | Field Name | Field Value |
    | --- | --- |
    | Apply filter to | Junction |
    | Field | Association Type |
    | Operator | equals |
    | Value | Peer |
    
    ![ARC related accounts node](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-product/images/feature_arc/arc_related_accounts_node.png)
6. Click **Done**. Configure the node Display and Actions tabs.
7. Save your graph.

#### See Also

- [Create a Relationship Graph in ARC](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_relationship_graph.htm&type=5&language=en_US)