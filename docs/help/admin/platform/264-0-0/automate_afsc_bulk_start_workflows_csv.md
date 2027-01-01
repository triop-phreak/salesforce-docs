---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dcdbbc753f624a8cf60329ad25b54c4d37f41809dcaf7cfdfd5bbcbcc8e2ce9
title: Start Multiple Workflows from a CSV File in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_bulk_start_workflows_csv.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bulk_start_workflows_csv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd9cead33dd8b89a94a40b87aec862ffe8baf55eefd8dba7230a48d037ae594b
description: Upload a CSV file to start up to 2,498 workflows at the same time in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Start Multiple Workflows from a CSV File in Regrello

Upload a CSV file to start up to 2,498 workflows at the same time in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d12088e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d12088e39 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d12088e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12088e73 ">To create workflows in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12088e73 ">Admin role, Creator role, or Workflow owner access</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12088e73 ">To manage workflows in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12088e73 ">Admin role, Workflow owner access, or Edit access</td>

          </tr>
        </tbody>
      </table>

Use the bulk create wizard to run many workflows from the same blueprint at the same time. For example, start workflows that onboard a new batch of suppliers or process a set of orders. You can create up to 2,498 workflows in a single upload. The wizard validates your data before creating the workflows and shows you exactly what requires a fix.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_important.png)

Important Some blueprints aren't supported for bulk workflow creation.

- Blueprints with a Signature field in the intake
- Blueprints with a Data Source field in the intake
- Blueprints that contain a task assigned to an AI agent without a plan generated

1. In the navigation sidebar, click **Blueprints**.
2. Find the blueprint that you want to use and click its three-dot dropdown list.
3. Select **Bulk create via CSV**.
    
    The bulk create wizard opens.
4. Click **Download CSV with instructions**.
    
    The template includes columns for each field in the blueprint's intake form, plus a Name column and an optional Tags column.
5. Open the template in a CSV editor such as Microsoft Excel, Google Sheets, or Numbers, and fill in the data.
    
    Each row in the template represents one workflow.
    
    - Enter data for all required columns.
    - Make sure that the data matches the format described in the column headers.
    - The Name must be unique for each row.
    - For Tags, leave the cell blank or enter existing tag names in a comma-separated list.
    - For Multi-select fields, enter multiple values in a comma-separated list.
    - For People fields, enter multiple email addresses in a semi-colon separated list. Duplicate email addresses in the same field aren't supported.
    - For Date fields, use MM/DD/YYYY, YYYY-MM-DD, or other standard date formats.
    - For Document fields, document file names can include these special characters: `!"*#$%&/()-.`
    - For Document field values that reference a document, the entered file name must match the uploaded file name. For values that reference an external link, the entered URL must match the provided URL. External links and file types are supported only if the Document field is configured to accept them. To review the field’s configuration, find the field on the Fields page.
6. Return to the wizard and click **Next: Upload CSV**.
7. Click **Drop your CSV here or click to upload**.
8. Select your CSV file.
    
    If your CSV file has Document fields a Documents section shows.
9. If your CSV file has Document fields, in the Documents section,click **Attach** to upload the files or **paste** to provide the URLs.
10. Click **Next: Review**.
11. Check for validation errors and warnings.
    
    Issues are flagged and sorted to the top of the table. You must fix all problems before you can start the workflows. Warnings don't block submission but it's recommended that you review them. For a complete list of validation rules, see [Bulk Workflow Creation Validation Rules in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bulk_start_validation.htm&release=264.0.0&type=5 "Review the validation rules that apply when you create workflows from a CSV file in Regrello.").
    
    If you enter a user who doesn't exist in the workspace, the validation result depends on your access level:
    
    - If you have the required access to add users, the issue appears as a warning and you can create the workflows. After Regrello creates the workflows, it sends invites to the new users.
    - If you don't have the required access to add users, the issue appears as an error and you must fix the error before you can create workflows.
    
    To fix issues, you can:
    
    - Edit the data directly in the table, or
    - Go back to the previous step and upload a corrected CSV file.
12. When all the problems are resolved, click **Next: Start workflows**.
    
    The workflows are queued for creation. You receive an email when Regrello has created all the workflows. The email shows the successfully created workflows and the workflows that failed. If any workflows failed, the email includes a CSV file of the errors that you can correct and re-upload.

The time it takes to create all the workflows depends on the number of workflows in the CSV, their complexity, and other activity in your workspace.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_important.png)

Important If you update the blueprint while Regrello is creating workflows, any workflows that haven't started yet use the latest version of the blueprint. If you change intake fields during processing, some workflows can fail.

- **[Bulk Workflow Creation Validation Rules in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bulk_start_validation.htm&release=264.0.0&type=5)**  
    Review the validation rules that apply when you create workflows from a CSV file in Regrello.