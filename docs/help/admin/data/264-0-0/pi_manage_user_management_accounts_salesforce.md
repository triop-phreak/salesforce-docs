---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb3ba028a28bb4c4b933f8f23f73b63832c47d8419c5453747c2c898348db6ef
title: User Account Management in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_manage_user_management_accounts_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_manage_user_management_accounts_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d336a93e40b9611a10ec68ee2fa01a0e1dd22cd7cc60d031b1d241b362771cfc
description: Apromore users authenticate through Salesforce, which is the system of record for their accounts. Create, edit, deactivate, delete, and reset passwords for your Apromore users in Salesforce so that they can log in.
products:
  - Data 360
release: "264"
---
# User Account Management in Salesforce

Apromore users authenticate through Salesforce, which is the system of record for their accounts. Create, edit, deactivate, delete, and reset passwords for your Apromore users in Salesforce so that they can log in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

Because Apromore users authenticate through Salesforce, you manage the full account lifecycle in Salesforce Setup, not in Apromore. After a user logs in to Apromore at least once, you view them, assign their roles and groups, and export their details in Apromore.

## Create Users

To give a new team member access to Apromore, create their user account in Salesforce. See [Add a Single User](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5&language=en_US) and [Add Multiple Users](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5&language=en_US).

## Edit Users

To update a user's details, such as their name, email, or contact information, edit their account in Salesforce. See [Edit Users](https://help.salesforce.com/s/articleView?id=platform.editing_users.htm&type=5&language=en_US) and [Considerations for Editing Users](https://help.salesforce.com/s/articleView?id=platform.users_edit_considerations.htm&type=5&language=en_US).

## Change User Passwords

When a user is locked out or needs a credential reset, change their password in Salesforce. See [Edit Users](https://help.salesforce.com/s/articleView?id=platform.editing_users.htm&type=5&language=en_US).

Because Apromore users authenticate through Salesforce, you can't change a user's password in Apromore.

## Deactivate Users

When a user leaves your team or no longer needs access, deactivate their account in Salesforce to revoke their access to Apromore while preserving their ownership of files and assets. See [Deactivate Users](https://help.salesforce.com/s/articleView?id=platform.how_to_deactivate_users.htm&type=5&language=en_US).

In Apromore, a deactivated user appears in the Users list with a **(deactivated)** suffix on their username, and their row is dimmed but remains selectable. Action buttons are unavailable for a deactivated user, and the user doesn't appear in the lists for sharing files and assets, assigning roles, assigning groups, or assigning properties. A deactivated user is still shown as the owner of the files and assets they own.

## Delete Users

To permanently remove a user who no longer needs access, delete their account in Salesforce. See [Delete Users](https://help.salesforce.com/s/articleView?id=platform.deactivating_users.htm&type=5&language=en_US).