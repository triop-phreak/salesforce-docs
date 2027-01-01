---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5e4f405e63dd69e3bf1da9bb54934734ef76e64fdabc7c8a698e2de2b9da682
title: Configure Your Workspace Settings in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_settings_workspace.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_settings_workspace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b9540a3e0592dbd48bb2138827ec5f9321330cf3c305d23b6217c35710137a6
description: Configure workspace-wide settings in Regrello from the Admin settings page or from the workspace name.
products:
  - Cross Cloud
release: "264"
---
# Configure Your Workspace Settings in Regrello

Configure workspace-wide settings in Regrello from the Admin settings page or from the workspace name.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d28718e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d28718e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d28718e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28718e73 ">To manage workspace settings in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28718e73 ">Admin role</td>

          </tr>
        </tbody>
      </table>

Workspace settings control how Regrello looks and behaves for everyone in your organization. You manage most workspace settings from the Admin settings page. To rename the workspace, enter the new name by clicking the current name. Changes apply to all users in the workspace.

## Set Up Workspace Branding

Customize your workspace navigation sidebar and emails by applying your company’s colors and logo.

In admin settings, the Personalization configuration panel has separate sections for the navigation sidebar and for emails. A live preview updates as you make changes so you can verify how your brand looks before saving. Contact your brand team for the correct hexadecimal color values and logo files.

1. In the navigation sidebar, click **Admin**.
2. Click the **Settings** tab.
3. In the **Personalization** section, click **Edit**.
4. In the **Sidebar** section, customize the sidebar appearance:
    - For **Logo**, click or drop a PNG file to upload your company logo. Regrello resizes it automatically.
    - For **Text and Icons**, enter the hexadecimal color value for sidebar text and icons.
    - For **Background**, enter the hexadecimal color value for the sidebar background.
5. In the **Emails** section, customize the email logo:
    - To use the same logo as the sidebar, select **Same as sidebar**.
    - To use a different logo, click or drop a PNG file to upload a separate email logo.
6. Click **Save**.

Regrello applies your branding to the app sidebar and emails for all users in the workspace.

## Set Task Due Dates for Business Hours

Select whether to allow setting task due dates for any day or time, or only for regular business hours. The business calendar settings only apply to tasks that haven’t started. Completed and In Progress tasks aren’t affected.

Choose from these options:

Default:

Tasks can be due anytime, including weekends and at any hour.

Business calendar:

Tasks can only be due Monday through Friday, or from 8:00 AM to 5:00 PM, or both Monday through Friday, or from 8:00 AM to 5:00 PM. This applies only to tasks due dates set to **Time to complete**.

1. In the navigation sidebar, click **Admin**.
2. Click the **Settings** tab.
3. In the **Business calendar** section, click **Edit**.
4. Select **Default** or **Business calendar**.
5. If you selected **Business calendar**, select whether you want:
    - Only Monday through Friday, but at any time
    - Only 8:00 AM to 5:00 PM, but 7 days a week
    - Only Monday through Friday and only from 8:00 AM to 5:00 PM.
6. Click **Save**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note For tasks assigned to multiple people, Regrello calculates due dates based on the user's timezone that would result in the earliest due date.

Regrello uses the business calendar to calculate task due dates for all users in the workspace.

## Rename Workspace

1. In the navigation sidebar, click your current workspace name.
2. Click **Rename workspace**.
3. Enter the new name.
4. Click **Save changes**.

Regrello updates the workspace name for all users.