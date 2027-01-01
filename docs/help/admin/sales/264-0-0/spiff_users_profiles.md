---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f27382a179fab63f0b25df1c56283cde83e8d5045cfb4657a9cc886f0fa8be5b
title: User Profiles in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_users_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_users_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c215a572f8d95a918c9d957dc5d791bb0c8d5a361fb373f1ecd997ad6c5deb10
description: On the User Profile for a specific user, you can see segments for User Info, Team Assignments, Plan Assignments, and Quotas. Admins can use the user impersonation feature to log in as other users in the system. This lets them see the platform from that user’s point of view.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# User Profiles in Salesforce Spiff

On the User Profile for a specific user, you can see segments for User Info, Team Assignments, Plan Assignments, and Quotas. Admins can use the user impersonation feature to log in as other users in the system. This lets them see the platform from that user’s point of view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## User Profile

To go to a user’s profile, in the Users table, click a user’s name in blue to open their profile. You can also use the global platform search option to navigate directly to a specific user. On the User Profile for a specific user, you can see segments for User Info, Team Assignments, Plan Assignments, and Quotas. You can also change the user information as well as any plan, team, or quota details related to the user. To make changes, click Edit (6) in any section.

![User profile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_user_management_user_profile.png)

## Global Search

Use the platform’s global search (1) to quickly find specific users, plans, deals, teams, quotas, reports, and more. Narrow your search by selecting a specific category from the menu on the left.

![Global search](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_user_management_global_search.png)

## User Avatar

You can personalize your avatar by uploading a photo in your user settings, in the top-right corner of the interface. Your avatar is visible to other users based on their role and permissions.

## User Impersonation

The User impersonation feature lets admins log in as other users in the system. This lets them see the platform from that user’s point of view. This feature is useful for troubleshooting issues, reviewing permissions, changing a user, and ensuring that everything is set up correctly before a system rollout. However, admins can't impersonate other admin users.

To impersonate a user, an admin must navigate to the user profile and then choose **Log In As This User** (3). A confirmation window appears, and upon confirming, the admin enters impersonation mode.

While impersonating, the admin has the same access and abilities as the user they’re impersonating, based on that user's roles and permissions. All changes made during this mode are recorded in the System Activity Log. The log shows that the admin is making changes, not the impersonated user,

To exit impersonation mode, click **Exit Impersonation**. Sessions are limited to 1 hour for security purposes, after which you can choose to end or continue the session. All activities during impersonation are logged for transparency and security.

## User Info

In the User Info section, you can update the name, email, role, or preferred currency (if the currency is different from the company’s currency).

![User info](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_user_management_user_info.png)

- Email and Login Email (7): Each user added to Spiff requires an Email field entry. This field isn’t required to be unique. However, we recommend that each email address is unique to one user ID. When you invite users to Spiff, the invitation is sent to the email address listed in this field. After the user logs in to Spiff for the first time, following an admin invitation, the email tied to their login will be added to the Login Email field automatically. To change the email tied to a user's login, click **Edit**, and then update the Login Email field. We recommend updating the Email field as well, so the two fields remain identical.
- Role (8): By default, users are given the Representative user role, which is the most basic role a user can get.
- Preferred Currency (9): You can update the preferred currency for a user if the currency is different from the company’s currency. The preferred currency dropdown appears only if you’ve synced or uploaded currency rates.
- Active or Archived (10): When **Make this user visible** is selected, the user is active. To archive a user, deselect this option. The user is set to Archived in all related plans, payout rules, and so on. To stop a user’s information updates from an external source or from Salesforce, deselect **Keep this user’s data synced**.

#### See Also

- [User Roles and Permissions in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&release=264.0.0&type=5 "Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.")
- [Invite Users to Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_users_invite.htm&release=264.0.0&type=5 "If your organization isn’t using SSO, you can invite reps to see tier commissions in Salesforce Spiff.")
- [Considerations for Logging in to Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_users_passwords_and_logins.htm&release=264.0.0&type=5 "When a user signs in, Spiff checks whether their credentials are associated with single sign-on (SSO) or multi-factor authentication (MFA) systems.")
- [Bulk-Uploading Users, Plan and Team Assignments, Currency Rates, and Quotas](https://help.salesforce.com/s/articleView?id=sales.spiff_bulk_upload_management.htm&release=264.0.0&type=5 "Manage large updates to your users, plans, teams, currency rates, and quotas in Salesforce Spiff by bulk-uploading records in Mass Data Management.")