---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ce08f4026016b91d6eb27c5ac0ff2c3b0261d5081e612ad500032dc68d2e357
title: Configure a Member Relationships Node
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_arc_create_member_rel_node.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_member_rel_node.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64aa8a598edf4117534f9762d1c0a8b4e238aa940a7a8c1557428e812c4035f5
description: Lists accounts that are currently tied to a parent account. For example, a trust that holds assets for the household. The relationship (association type) is account-account relationship (member).
products:
  - Financial Services
release: "264"
---
# Configure a Member Relationships Node

Lists accounts that are currently tied to a parent account. For example, a trust that holds assets for the household. The relationship (association type) is account-account relationship (member).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d264769e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d264769e69 ">To create an ARC Relationship Graph:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d264769e69 ">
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
    
    Important The Root Node object must be Account to configure the Member Relationships Node.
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
    | Value | Member |
    
    ![ARC member relationship node](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-product/images/feature_arc/arc_related_member_node.png)
6. Click **Done**. Configure the node Display and Actions tabs.
7. Save your graph.

#### See Also

- [Create a Relationship Graph in ARC](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_relationship_graph.htm&type=5&language=en_US)