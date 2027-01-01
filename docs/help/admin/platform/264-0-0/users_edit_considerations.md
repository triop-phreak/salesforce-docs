---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1d3e39d398d2c90a0797c6b9bad3342968cab679c856eec116894f05f4ee86d
title: Considerations for Editing Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_edit_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_edit_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cef8a7e16eae320dc314e879c73bc2c0593a42a20114d9f56ba907d4d363b1c1
description: Be aware of these behaviors when editing users.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Considerations for Editing Users

Be aware of these behaviors when editing users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

## Usernames

Usernames must be unique across all Salesforce orgs, including trial and Sandbox orgs. The username must be in the format of an email address, for example, jane@salesforce.com. The email used in your username need not function or match the email address used for the account. You can have the same email address associated with your account across multiple orgs. For example, create unique usernames like jane@company.sandbox and jane@trialorg.company.com, for different accounts that are associated with the same email address. Keep in mind that Salesforce Customer Support can’t change usernames or deactivate users from an org. If you get a Duplicate Username error, check if the username is already in use in your production, trial, or Sandbox orgs. Deactivate or change the username for the user record, then create your account with your desired username in your production org. If you’re unable to change or deactivate a username, contact your Salesforce admin for help. If you’re unable to locate the org where the username is already in use, try a different username to create your account.

If you change a username, a confirmation email with a login link is sent to the email address associated with that user account. If an organization has multiple login servers, sometimes users can’t log in immediately after you change their usernames. The change can take up to 24 hours to replicate to all servers.

## Changing email addresses

If you change a user’s email address and the Generate new password and notify user immediately setting is disabled, Salesforce sends a confirmation message to the updated email address. Before the new email address is active, the user must click the link provided in the message.

If a user changes their own email address, Salesforce sends a confirmation message to the user’s new email address and a verification code to the old address. When the user receives the confirmation email, they must enter the verification code to finish updating their email address.

If you change a user’s email address and the Generate new password and notify user immediately setting is enabled, Salesforce sends a password reset link to the new email address. Before the new email address is active, the user must create a new password.

The Generate new password and notify user immediately setting is available by default to orgs created after Summer ’21. For orgs created before Summer ’21, contact Salesforce customer support to enable it.

## Personal information

Users can change their personal information after they log in.

## User Sharing

If the organization-wide default for the user object is Private, users must have Read or Write access to the target user to access that user’s information.

## Domain Names

You can restrict the domain names of users’ email addresses to a list of specific domains. Any attempt to set an email address with another domain results in an error message. To enable this functionality for your organization, contact Salesforce.

#### See Also

- [Edit Users](https://help.salesforce.com/s/articleView?id=platform.editing_users.htm&release=264.0.0&type=5 "To change a user's details—such as username, profile, role, or contact information—edit the user account.")