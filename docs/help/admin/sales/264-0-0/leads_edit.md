---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a656c86ae51d330874d842e6cab905e92949af6cb893bf2d48bf34eae8b12163
title: Display and Edit Leads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/leads_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.leads_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52581ca36b0e90d06e5ad5d5d195cb9cc5081b2a7db34ca0df18e1477b113fc9
description: Display, edit details, and share leads.
products:
  - Sales Cloud
release: "264"
---
# Display and Edit Leads

Display, edit details, and share leads.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Pro Suite</strong>, and <strong>Developer</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37329e88">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37329e88 ">To view leads:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37329e88 ">Read on leads</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37329e88 ">To change leads:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37329e88 ">Edit on leads</td>

          </tr>
        </tbody>
      </table>

- Display leads: After you have located a lead, click the lead name to display detailed information.
    
    If hover details are enabled, hover over any lookup field on the detail page to view key information about a record before clicking into that record’s detail page. If your admin sets up field validation rules for leads, Salesforce checks the lead field values whenever a lead owner views an unread lead. If any of the fields contain invalid information, an error is shown. You can correct the error by adding valid information to the field.
- Edit lead details: To update a lead, from the lead record, click **Edit**, and then change the fields you want to update.
    
    Optionally, select the Assign using active assignment rule checkbox below the lead detail to automatically reassign it using the active lead assignment rule. If the Assign using active assignment rule checkbox is selected and no assignment rule criteria is met, the lead is assigned to the Default Lead Owner. When you have finished, save your changes.
    
    Open activities associated with a lead aren’t reassigned using the active lead assignment rule. To reassign a lead and its open activities, assign the lead to a new owner.
- Edit leads in list views: To update more than one lead from a list view in Salesforce Classic, select the leads you want to edit and then double-click the field value you want to change. To update more than one lead status in Lightning Experience, select the leads you want to edit and then choose **Change Status** from the Action menu.
    
    When updating Lead Statuses from a list view, all Lead Status values are available, even if your admin has created a Lead-based process that limits the available statuses. To limit the available statuses to those supported by your lead process, update the Lead Status from the lead details page.
- View lead updates and comments (Chatter): Display a feed of updates, comments, and posts about the lead.
- View lead related lists: View information related to the lead, including activities, notes, attachments, and any campaigns associated with the lead. Your personal customization, and any customization your admin has made to page layouts or your permissions to view related data determine the related lists that you see for leads.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)
    
    Note Hover over the links at the top of a detail page to display the corresponding related list and its records. If Chatter is enabled, hover links display below the feed. An interactive overlay allows you to quickly view and manage the related list items. Click a hover link to jump to the content of the related list. If hover links are not enabled, contact your Salesforce administrator.
- Share leads: Your admin defines the sharing model for your company. If it’s private or Public Read Only, you can use lead sharing to increase access to your leads. In Professional, Enterprise, Unlimited, Performance, and Developer Edition organizations, share a lead with other users, groups, or roles by selecting **Sharing** from the Action menu.
- Print leads: To open a printable version of the record details, select **Printable View** from the Action menu.