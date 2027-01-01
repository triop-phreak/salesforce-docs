---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbe584d0afc19a97b394741b3dc89cca2b8c0cf1ef81f2aecb34b798e5266dfb
title: Add the Edit Group Record Action to an Account Node in ARC (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_group_builder_edit_arc_graph.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_group_builder_edit_arc_graph.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24a73317671d629bb650dc49b3ab4f532bcbbdf07a4f7ea071f55c63685149dd
description: Customize the ARC Relationship Graph Component with a record action to open the Group Builder Edit window on Account nodes.
products:
  - Financial Services
release: "264"
---
# Add the Edit Group Record Action to an Account Node in ARC (Managed Package)

Customize the ARC Relationship Graph Component with a record action to open the Group Builder Edit window on Account nodes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76019e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76019e72 ">To view the Group Builder Edit window on an ARC Relationship Graph</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76019e72 ">
              <p style="margin-bottom:0;">Financial Services Cloud Extensions OR FSC Sales OR FSC Service</p>
            </td>

          </tr>
        </tbody>
      </table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

To show the Group Builder Edit window on an ARC Relationship Graph, the Account record type must be Group. For example, Household is a Group record type. Use the Group Record Type Mapper to set Accounts to record type Group.

1. From Setup, in the Quick Find box, enter Actionable Relationship Center, and then select **Actionable Relationship Center**.
2. Click **New Relationship Graph** or edit an existing graph.
3. Create a new Account node or select an existing Account node.
    
    You can add the Group Builder Edit action only to Account nodes. And you can’t add the Group Builder Edit action to the root node.
4. Configure the field on the Properties tab and the Display tab.
5. Click the **Actions** tab.
6. In Record Actions, click **Select an Item** and select **Edit Group**.
    
    ![ARC add Edit Group record action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/groups_and_households_managed_package/fsc_group_edit_window_arc.PNG)
7. Save your changes.

#### See Also

- [Create a Custom ARC Relationship Graph](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_create_custom_arc_graph.htm&type=5&language=en_US)