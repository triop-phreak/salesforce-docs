---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05106cbf12afb168a77a572c6ec7f3294b7f80965be0a1ee304a62ec9428be94
title: Upload Team Assignments in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_bulk_upload_team_assignments.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_bulk_upload_team_assignments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3feee14a20d4245cb4eaad368467f25d54f58d8d01a22d388a4e047c24ebbed
description: Manage large updates to your team assignments in Salesforce Spiff by bulk-uploading team assignment records.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Upload Team Assignments in Salesforce Spiff

Manage large updates to your team assignments in Salesforce Spiff by bulk-uploading team assignment records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11599e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11599e78 ">To upload team assignments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11599e78 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with these permissions turned on.</p>
              <ul>
                <li>Users: Edit</li>

                <li>Teams: Manage</li>

                <li>Data Sources: Edit</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Teams must be created before uploading team assignments. The team assignment template contains six fields. Three fields are required for import.

  
| Field | Required? | Description |
| --- | --- | --- |
| user\_id | Required | The external ID of the **user** being assigned to a team. This value can be found in the Users table in the User External Id column. |
| effective\_as\_of | Optional | Determines the start date of the team assignment. Dates must be in the YYYY-MM-DD format. This value can be updated in the UI after upload. |
| effective\_until | Optional | Determines the end date of the team assignment. Dates must be in the YYYY-MM-DD format. This value can be updated in the UI after upload. |
| is\_manager | Required | A Boolean field indicating if the user should be assigned as a team lead (TRUE) or team member (FALSE). |
| external\_id | Optional | The unique identifier for each team assignment, since a user can be assigned to multiple teams. Duplicate entries overwrite the existing team assignment. The same ID must be used when updating team assignments or creating a new record. This value can be updated in the UI after upload. |
| team\_name | Required | The name of the team to which the rep is assigned. The team must already exist in the system or the record will error. |

1. In the Admin menu, select **Users** (1).
2. Select **Team Assignments** in the left panel (2).
    
    ![Mass Data Management: team assignment](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_mass_data_manage_team_assign.png)
3. Download the example template.
    1. Click the upload button near the top-right corner of the screen (3).
    2. Then click **Download the example file** on the modal.
4. Add new team assignment records to the file.
    
    - To edit the file manually, open the example .csv file in a text editor, and add the new team assignment records to the file.
    - If you use a spreadsheet program like Microsoft Excel to add your team assignment information, apply the correct date formatting. Because date formats change when the .csv file is opened in Excel, revert the format to the correct YYYY-MM-DD format by placing a ' mark at the front of the date. For example, the 1/1/2025 date can be updated to the correct format by entering '2025-01-01 in the cell.
    
    When you edit the file, don't edit the field headers on the template. Make sure that the three required fields are specified for each record. Delete the example records or they’ll be uploaded to the system. Although the field isn’t required, we highly recommend creating a unique external\_id for each plan assignment record. This ensures a smooth process if you anticipate updating records by bulk upload. Use the same external\_id for records you attempt to update through upload.
5. (Optional) Edit existing plan assignment records.
    1. Download the Team Assignment table. Click the download icon in the top right of the table (3) to export a .csv file of all existing team assignment records.
    2. For any record that needs changing, edit the **Effective As Of** or **Effective Until** entries. Remember to use the YYYY-MM-DD format.
    3. Copy the updated records from this table and paste them into the example file.
6. Upload the file.
    1. Click the upload button near the top-right corner of the screen (3).
    2. Click **Browse your computer** or drag and drop the file.
        
        A notification appears indicating the upload is in progress.
    3. Click the link to navigate to the File Import Status page. You can access this page by clicking the "i" indicator on the table settings (5).

The File Import Status Table provides details about each upload, including important information like Status (Complete or Imported with Errors), Validation Alerts that link to the error message, and timestamps of the imports. If a file contains errors, only the records with errors are rejected.