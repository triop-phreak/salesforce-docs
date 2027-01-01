---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef4786f9427ba263a57972032d9693b39871b5826e4231f1eba1361b69d7c854
title: Add Users to Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_adding_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_adding_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03441a696d92cbcbc47226cd9eaf1ef2db0cde32d48290d4f99a2c0f70b54f86
description: Add new users to Regrello by assigning them tasks, adding them directly, or adding multiple users in bulk.
products:
  - Cross Cloud
release: "264"
---
# Add Users to Regrello

Add new users to Regrello by assigning them tasks, adding them directly, or adding multiple users in bulk.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d22199e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d22199e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d22199e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22199e73 ">To manage user data in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22199e73 ">Admin role or People Admin role</td>

          </tr>
        </tbody>
      </table>

Before you begin, review [User Roles and Access Levels in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_roles.htm&release=264.0.0&type=5 "Assign specific roles to users that define what they can do in Regrello. You can use the system roles, or create custom roles. Grant granular access levels to blueprints and workflows.") so you can assign the correct roles to new users.

Regrello is an invite-only platform. You can add users in several ways depending on your needs. To add or update multiple users by using a CSV file, see [Add and Update Multiple Users in Bulk in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_bulk_create_update_multiple_users.htm&release=264.0.0&type=5 "Upload a CSV file to invite users to the workspace, add roles to existing users, or update their names. A CSV file can include up to 10,000 rows, including the header row. You can add roles to users. You can't remove or create roles by uploading a CSV file.").

The new users receive a Welcome to Regrello email automatically. The users click the **Accept Invite** button and follow the log in process. For details on signing in, see [Logging In to Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_sign_in.htm&release=264.0.0&type=5 "Log in to Regrello by using your invite email, and learn when you need to log in and when you don't need to log in.").

## Add a User Through a Task

The easiest way to invite a single user is to assign them a task. When you assign a task to a new email address, the user gets a task assignment email. Users also get an email inviting them to join Regrello so they can log in.

1. When creating or editing a task, for Assigned to, enter the new user's email address.
    
    The Invite person button shows.
2. Click **\+ Invite person**.
    
    The new user window opens.
3. Enter the user's information and then click **Invite**.
    
    The user receives a Welcome to Regrello email with a link to log in to the workspace.

## Add a User Directly

Create a single user account by directly inviting them to the workspace.

1. In the navigation sidebar, click **Admin**.
2. Click the **People** tab.
3. Click **\+ Add or update**.
4. Click **Invite via direct entry**.
5. Click **Select**.
6. Enter the new user's name and email address.
7. For Type, select **Internal** or **External**.
8. Optionally, select a role or multiple roles for the user.
9. Optionally, select a language.
10. Click **Invite**.
    
    The user receives a Welcome to Regrello email with a link to log in to the workspace.

## Resend an Email Invite to a User

Resend a workspace invite email so a user can log in.

1. Go to your workspace's login page.
2. Click **Resend email invite**.
    
    The user receives a Welcome to Regrello email with a link to log in to the workspace.