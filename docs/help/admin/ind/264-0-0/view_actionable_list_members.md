---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65bcee4a995b4e936d8a16e50140d6a7452c701a48b828f1d2f82d61023a73c0
title: View Actionable List Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/view_actionable_list_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.view_actionable_list_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 052ea20852f23bf06efd3710ec23358e44d7d8a90cf3e45dc86c1a190008ec0a
description: Manage your agents and business efficiently by using the Actionable List Members component. Select an actionable list to view the associated prospects in the Actionable List Members component.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# View Actionable List Members

Manage your agents and business efficiently by using the Actionable List Members component. Select an actionable list to view the associated prospects in the Actionable List Members component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.actionable_list_members_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Actionable List Members in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2863e78">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2863e78 ">To view actionable list members:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2863e78 ">Actionable Segmentation permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_note.png)

Note The Actionable List Members component sorts the prospects by the record creation date of the prospects in the descending order.

Each record in the component includes:

 
| COLUMN | DESCRIPTION |
| --- | --- |
| Reference Record | Name of the prospect. |
| Actionable List Member Status | Status of engagement with the prospect. |
| Assignee | Name of the agent that the prospect is assigned to. |
| Last Modified Date | The date and time when the record was last modified. |

![The Actionable List Members component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_list_members/view_actionable_list_members.png)

- To see key information about the actionable list at a glance, see the highlights panel (1).
- To perform an action on several prospects, select up to 200 records and click a bulk action button, such as Change Assignee (2), on Bulk Action Panel.
- To search for a prospect, enter the prospect’s name in the search field (3), and either press Return or Enter, or click outside the search field. You can clear the search results by clicking ![Cross icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_list_members/search_box_cross.png) in the search field.
- To add or remove columns, click ![Select columns icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_list_members/actionable_list_members_select_columns.png) (4).
    
    The Select Columns window opens. You can't remove the columns with ![Lock icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_list_members/actionable_list_members_lock_icon.png) next to their names. You can add up to 15 columns, including the locked columns, from the base object that's used to create the actionable list.
- To view a prospect, click the prospect’s name (5).
- To get a quick preview of the prospect without navigating out of the page, click ![Information icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_list_members/actionable_list_members_info_icon.png) (6).
- To wrap or clip the text in columns, click ![Down arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_list_members/column_header_down_arrow.png) in the column headers and select the relevant option (7).
- To sort the columns alphabetically, click the column headers (8). Sometimes when you sort the prospect list using the Actionable List Status, Actionable List Member Status, or Assignee status column, you’re unable to see the sorted list because you don’t have access to all the prospect records in the actionable list. To see the list of prospects, refresh the page.
- To view the details of the assignee, click the assignee's name (9).
- To change the status of engagement with a prospect, click ![Down arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_list_members/actionable_list_members_down_arrow.png), and then click **Change Status** (10).

- **[Create Action Plans by Using Prebuilt Bulk Action](https://help.salesforce.com/s/articleView?id=ind.create_bulk_action_plans.htm&release=264.0.0&type=5)**  
    List creators can generate action plans for multiple actionable list members and assign action items to various colleagues as defined in the action plan template.

#### See Also

- [Select Default Visible Columns for Actionable Lists](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_select_columns.htm&type=5&language=en_US)
- [Configure Actionable List Member Statuses](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_configure_listmember_status.htm&type=5&language=en_US)
- [Create Actionable List Definitions](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_create_list_definition.htm&type=5&language=en_US)