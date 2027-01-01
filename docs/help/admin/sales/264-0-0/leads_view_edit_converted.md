---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 446d62bd47eb2eef6f5f4b977a9c3a653e5fe3c443352e8809c40781775006db
title: Let Users View and Edit Converted Leads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/leads_view_edit_converted.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.leads_view_edit_converted.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2460ee0ec4a7ddf3d2acdff6bbacb4c3a1623ce4303fb26af0ef95ed5431333c
description: Assign the View and Edit Converted Leads permission to the marketing and sales operations users who need to view and edit converted leads.
products:
  - Sales Cloud
release: "264"
---
# Let Users View and Edit Converted Leads

Assign the View and Edit Converted Leads permission to the marketing and sales operations users who need to view and edit converted leads.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Pro Suite</strong>, and <strong>Developer</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65781e88">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65781e88 ">To assign a permission set to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65781e88 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

Salesforce periodically indexes your unconverted leads to make them searchable. After lead conversion, Salesforce doesn’t index the lead again. If a lead is converted before it’s indexed, or a user updates a lead after conversion, the lead isn’t searchable.

1. From Setup, enter Permission Sets and select **Permission Sets**.
2. Click **New**.
3. Enter a name for the permission set, and then save it.
4. Click **App Permissions**, and then click **Edit**.
5. Under Sales, select the View and Edit Converted Leads permission.
6. Save the permission set.
7. From Setup, enter Users and select **Users**.
8. Select the user that you want to assign the new permission set to.
9. Scroll to the Permission Sets related list and then click **Edit Assignments**.
10. Assign the permission set to the user, and then save your changes.

The location where a converted lead appears depends on the interface that you use.

   
| Where to see converted leads | Lightning Experience | Salesforce Classic | Salesforce mobile app |
| --- | --- | --- | --- |
| Recent Items list | No | Yes | No |
| Recent Records list in the Global Navigation tab | Yes | No | No |
| Global Search Results | Yes | Yes | No |
| Global Search Most Recently Used list | Yes | No | No |
| Recently Viewed list views | Yes | Yes | Yes |
| Campaign Member related list (only leads added after conversion) | Yes | Yes | No |
| Custom Lead lookup fields | Yes | Yes | Yes |
| Lead reports | Yes | Yes | Yes |
| Recent Records on Home page | Yes | No | No |

Users can’t reverse a lead conversion.