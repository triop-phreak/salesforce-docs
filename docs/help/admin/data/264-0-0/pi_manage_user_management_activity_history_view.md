---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 603a9a76c274be55adab4621d16afec478c7cb5a5a94781b3b4806bf415a6367
title: View Activity History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management_activity_history_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_activity_history_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c82c7051c3fdd31e809e259f281c62d80fafe2e3d6a63af45b4df0343dbb136
description: To monitor usage, troubleshoot issues, and keep an audit trail of actions taken in Apromore, open the activity history dashboard to review, sort, and download user actions.
products:
  - Data 360
release: "264"
---
# View Activity History

To monitor usage, troubleshoot issues, and keep an audit trail of actions taken in Apromore, open the activity history dashboard to review, sort, and download user actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d12380e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12380e58 ">To view activity history <span>Apromore</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12380e58 ">
              <span>Apromore</span> Manage User
            </td>

          </tr>
        </tbody>
      </table>

Use the activity history dashboard to see who did what and when, so that you can monitor how your team uses Apromore, investigate unexpected changes to logs, models, and folders, and keep an audit trail for recordkeeping. By default, the activity history dashboard sorts records by timestamp in descending order. For a description of each field in the dashboard and a list of the actions that Apromore records, see [Activity History Fields and Actions](https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_activity_history_actions.htm&release=264.0.0&type=5 "Look up the fields shown in the activity history dashboard and the full set of user actions that Apromore records. Each action belongs to an action type, such as Authentication, Authorization, Admin activity, Resource management, or Analysis, and applies to a log, model, folder, group, role, or user.").

1. From Apromore Portal, click the **User menu** icon that shows your initials.
2. Click **Activity history**.
    
    The activity history dashboard appears.
3. To sort the records, click a field.
    
    To sort by timestamp in ascending order, click **Timestamp**. An arrow-up icon appears. To return to descending order, click **Timestamp** again. To sort by another field, click that field. When you sort a field that has empty entries, rows with empty fields appear first in descending order and last in ascending order.
4. To download the activity history as a CSV file, click the drop-down menu in the top-left corner of the dashboard, and then select **Download activity history**.
    
    ![The activity history dashboard with the drop-down menu open in the top-left corner, showing the Download activity history option above a table of user activity records.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/process_intelligence/images/activity_history_download.png)
    
    The file downloads to your computer in CSV format.