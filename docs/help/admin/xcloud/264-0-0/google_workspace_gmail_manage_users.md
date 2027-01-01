---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68089138df87fb3f9ce7a0c75e4af41f4abef69350db3f822ab1c4b0dff84dce
title: Invite and Manage Users for the Salesforce Add-On for Gmail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/google_workspace_gmail_manage_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.google_workspace_gmail_manage_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02f1950f47eb0ab85188e1746971266e619f0bc882bcce2003d9023255876413
description: Invite users to Salesforce and the Salesforce add-on for Gmail. Before users can access the add-on, the add-on admin must coordinate with the Google Workspace admin to ensure the add-on is installed. Once installed, the add-on admin invites users of the same domain by entering their email addresses, and invited users receive an email to accept the invitation.
products:
  - Cross Cloud
release: "264"
---
# Invite and Manage Users for the Salesforce Add-On for Gmail

Invite users to Salesforce and the Salesforce add-on for Gmail. Before users can access the add-on, the add-on admin must coordinate with the Google Workspace admin to ensure the add-on is installed. Once installed, the add-on admin invites users of the same domain by entering their email addresses, and invited users receive an email to accept the invitation.

#### See Also

- [_Salesforce Help:_ Salesforce Add-on for Gmail Overview](https://help.salesforce.com/s/articleView?id=xcloud.google_workspace_gmail_overview.htm&release=264.0.0&type=5 "Use the Salesforce add-on for Gmail to work with Salesforce records without leaving Gmail. From the side panel, view and edit tasks, events, and other key records, and manage who's invited to use the add-on.")
- [_External Link:_ Salesforce (Beta) Add-On](https://workspace.google.com/marketplace/app/salesforce_beta/387029289581)
- [_External Link:_ Install Marketplace Apps for Your Organization](https://knowledge.workspace.google.com/admin/apps/install-marketplace-apps-for-your-organization)

## Invite a New Salesforce User

Invite a brand-new Salesforce user in your domain from **Manage Users** so they can use Salesforce in a browser and, after add-on access is in place, use the Salesforce add-on for Gmail.

1. In the Salesforce add-on for Gmail, open **Manage Users**.
2. Enter the user's email address and assign a user profile.
3. Click **Send Invitation**.

Users who are new to Salesforce and haven’t been invited to the add-on before receive a welcome email for login.

The user appears with **Invited** status in the admin’s view of the add-on until the user accepts the invitation and logs in. The invited user is listed as **User** until they log into the org with Google from the Salesforce login page. After they connect to the add-on, their full name associated with their Gmail account will appear and their status changes to **Active**.

Refer below to the invitation experience for existing or previously invited users.

## Invite an Existing Salesforce User

Existing Salesforce users who already use Salesforce in a browser still require a separate invitation to the add-on.

1. In the Salesforce add-on for Gmail, open **Manage Users**.
2. Enter the user's email and assign a user profile.
    
    If the user profile that you select differs from the user’s original Salesforce user profile, the new assignment is ignored.
3. Click **Send Invitation**.

The user doesn’t receive a welcome email for this add-on invitation.

## Deactivate and Reinvite Users

Deactivating a user in the add-on deactivates the user from both the add-on and the Salesforce org accessed in a browser.

To restore access:

- Browser only: Reinvite the user from Setup.
- Browser and add-on: Reinvite the user from the add-on in **Manage Users**.

Reinvitation doesn’t send a welcome email if the email has been used in the past to invite a user.

After a Salesforce admin invites a user, the user opens the Salesforce add-on for Gmail and clicks **Connect**.