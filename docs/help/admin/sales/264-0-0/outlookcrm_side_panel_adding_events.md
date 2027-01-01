---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29c31a94ad98d2aaf098482a1057df52f4f6d1e07efc32932d7847011989ba2f
title: Add Microsoft® Outlook® Events to Salesforce for Outlook (Retiring) Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_side_panel_adding_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_side_panel_adding_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4ac47977cb42d65c5d518b726b1287d2bbeee0342bacfb756bfcfe6ed981c39
description: Add Outlook events to Salesforce records by using the Salesforce Side Panel. The event is added to the Salesforce record as an activity, which you can see on the record’s Activity History or Open Activities related lists.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Add Microsoft® Outlook® Events to Salesforce for Outlook (Retiring) Records

Add Outlook events to Salesforce records by using the Salesforce Side Panel. The event is added to the Salesforce record as an activity, which you can see on the record’s Activity History or Open Activities related lists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d85375e93">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85375e93 ">To display the Salesforce Side Panel in Outlook:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85375e93 ">Side Panel in your Outlook configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85375e93 ">To add Outlook emails (including attachments), events, and tasks to Salesforce
              records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85375e93 ">Add Email in your Outlook configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85375e93 ">To add emails (including attachments), events, and tasks to multiple
              contacts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85375e93 ">Allow Users to Relate Multiple Contacts to Tasks and Events in Activity
              Settings</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

1. In Outlook, select an event or event series you want to add to Salesforce records. You can add an event to multiple contacts, and to one other record with which you can associate tasks, such as an account, a case, or an opportunity.
    
    ![Add Events to Salesforce Records with the Salesforce Side Panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/outlookcrm/sfo_side_panel_add_event.png)
2. In the Salesforce Side Panel, click ![Salesforce Side Panel Add Event Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/outlookcrm/sfo_side_panel_add_event_icon.png) for the contact, account, case, opportunity, or lead to which you want to add the event.
    
    You’ll see ![Salesforce Side Panel Added Event Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/outlookcrm/sfo_side_panel_add_event_green_icon.png) after you add the event.
3. Review the Salesforce records to which you added your event.