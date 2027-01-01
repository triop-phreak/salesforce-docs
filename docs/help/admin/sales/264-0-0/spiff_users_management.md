---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0da2e5fbe04199c4f9c37f067470d3c33433c150bc199205758be3837f5b1509
title: User Management in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_users_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_users_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b8be2a2540e4bb238ab6094bab37d3e6460ab3ddb5b6b64dfd826f50a8a937c
description: Each user in Salesforce Spiff has several attributes, such as their displayed name, email address, role (permissions), and default currency. Additionally, users are typically assigned to various teams, plans, and quotas. These attributes and assignments can all be managed by admins in the user management table and the user profile. Admins can use the user impersonation feature to log in as other users in the system. This lets them see the platform from that user’s point of view.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# User Management in Salesforce Spiff

Each user in Salesforce Spiff has several attributes, such as their displayed name, email address, role (permissions), and default currency. Additionally, users are typically assigned to various teams, plans, and quotas. These attributes and assignments can all be managed by admins in the user management table and the user profile. Admins can use the user impersonation feature to log in as other users in the system. This lets them see the platform from that user’s point of view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

The Users page under the Admin menu shows a table of all users in Salesforce Spiff.

![Users table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_user_management_user_table.png)

You can edit a user’s name, email, currency, and role.

Select or drag and select multiple users and invite them to Salesforce Spiff by using the invite icon (1). When you send out initial invites to use Salesforce Spiff, users receive an email informing them that they have 30 days to activate their account.

There are several actions you can perform on this page.

- Change the display density (2).
- Customize the fields displayed in the table (3).
- Click the eye icon next to a field to display or hide it from view.
- Download a CSV file with users and user information (4).
- Manually upload new users to Salesforce Spiff (5).
- View the status of a file import (6).
- Filter the list of users by team, plan, user status, or quota (7). Spiff hides archived users by default.
- Click a user’s name to bring up their profile.

- **[User Profiles in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_users_profiles.htm&release=264.0.0&type=5)**  
    On the User Profile for a specific user, you can see segments for User Info, Team Assignments, Plan Assignments, and Quotas. Admins can use the user impersonation feature to log in as other users in the system. This lets them see the platform from that user’s point of view.
- **[User Roles and Permissions in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&release=264.0.0&type=5)**  
    Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.
- **[Create a Custom Role in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_custom.htm&release=264.0.0&type=5)**  
    Fine-tune access for incentive compensation plans and give stakeholders control of specific Salesforce Spiff functionality. If a default Spiff role doesn’t provide the appropriate permissions for a user, create a custom role using a default role as a starting point.
- **[Adding Users in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_users_add.htm&release=264.0.0&type=5)**  
    Add users in Salesforce Spiff by creating individual users manually, importing a spreadsheet with details for multiple user records, or syncing user records from an connected external system, such as Salesforce.
- **[Archiving User Accounts in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_users_account_archive_management.htm&release=264.0.0&type=5)**  
    After you archive a user account, the Users table hides it until you filter the User status to show archived users. If you ever must assign this account to a new team or project, it won’t be available. You can unarchive the user account if needed.
- **[Download a User Access Export in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_user_access_report.htm&release=264.0.0&type=5)**  
    Review Salesforce Spiff user access and the date that access ended. The CSV file lists each user's role, Access Revoked Date, and Last Role Change Date.
- **[Set Up Multi-Factor Authentication for Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_mfa.htm&release=264.0.0&type=5)**  
    Multi-factor authentication (MFA) reduces the risk of unauthorized access to systems by requiring users to provide two or more verification factors, such as a password and mobile device with an authenticator app. MFA is optional in Salesforce Spiff and isn't available if your company uses single sign-on (SSO) authentication.
- **[Set Up Single Sign-On for Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_sso.htm&release=264.0.0&type=5)**  
    Support a more efficient experience for users who log in to Salesforce Spiff by setting up SAML single sign-on (SSO) with an identity provider, including Google, Okta, and Microsoft Azure Active Directory. Configure settings in your identity provider and in Spiff.
- **[Considerations for Logging in to Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_users_passwords_and_logins.htm&release=264.0.0&type=5)**  
    When a user signs in, Spiff checks whether their credentials are associated with single sign-on (SSO) or multi-factor authentication (MFA) systems.
- **[Unlock a User Account in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_users_account_unlock.htm&release=264.0.0&type=5)**  
    After ten invalid login attempts by a user, their account is locked in Salesforce Spiff. When the user's account is locked, they receive an email notification. Only an admin can unlock the account.