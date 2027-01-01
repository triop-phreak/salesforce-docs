---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abc327272fbf5ffc2d72c4659f7451b422833a8ed6b6845a610a5498451ab7cd
title: Add and Update Multiple Users in Bulk in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_bulk_create_update_multiple_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bulk_create_update_multiple_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e394462a07631703a87e0a093041ae9ea2d1c59118f801cc12ee6c19c2c2cc42
description: Upload a CSV file to invite users to the workspace, add roles to existing users, or update their names. A CSV file can include up to 10,000 rows, including the header row. You can add roles to users. You can't remove or create roles by uploading a CSV file.
products:
  - Cross Cloud
release: "264"
---
# Add and Update Multiple Users in Bulk in Regrello

Upload a CSV file to invite users to the workspace, add roles to existing users, or update their names. A CSV file can include up to 10,000 rows, including the header row. You can add roles to users. You can't remove or create roles by uploading a CSV file.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d21021e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d21021e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d21021e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21021e73 ">To manage user data in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21021e73 ">Admin role or People Admin role</td>

          </tr>
        </tbody>
      </table>

Regrello uses each person's email address to identify them in the CSV. New users have a **Create** action in the Review step, and existing workspace members have an **Update** action.

The Review step also flags rows with issues as a problem or a warning. Address all problems before you submit the upload. Regrello skips the data that it can't process in rows with a warning.

Include Email, Name, and Type columns in your CSV file. Enter Internal or External as the Type value for every row, including rows for existing workspace members. To assign roles to new users or add roles to workspace members, add a Roles column. Separate multiple roles with a semicolon (`;`).

1. In the navigation sidebar, click **Admin**.
2. On the **People** tab, click **\+ Add or update**.
3. Click **Invite multiple people**, and then click **Continue**.
4. Optionally, download the CSV template with instructions.
5. Click **Continue**.
6. Click to add or drag your CSV file and then click **Continue**.
7. Review the user list.
    
    The table shows a **Create** action for new users and an **Update** action for existing workspace members. Regrello highlights rows with a problem in red and rows with a warning in orange.
8. Optionally, to see all issues in one place, click **Download validation report**.
9. Optionally, address rows with problems.
    - To remove the row from the Review table, click ![Remove row icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/agentforce_operations/images/afsc_remove.png).
    - Fix the problem in the CSV file, click **Back**, remove the file, and upload the corrected file.
10. Optionally, address rows with warnings.
    - To remove the row from the Review table, click ![Remove row icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/agentforce_operations/images/afsc_remove.png).
    - Fix the issue in the CSV file, click **Back**, remove the file, and upload the corrected file.
    - Keep the row in the upload. When you submit the upload, Regrello skips the data it can’t process.
11. Click **Submit**.
12. Click **Finish**.
    
    The upload processes in the background. New users receive a Welcome to Regrello email with a link to log in to the workspace. You receive an email when the upload is complete.