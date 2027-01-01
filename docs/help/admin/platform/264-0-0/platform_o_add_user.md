---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 709d335878d18d62bdf60c4c6aa69a2cf24fae7442359e51948ad0e4fa2a22ec
title: Add a User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_add_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_add_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 214e2be67adee3f052a3596aa6d1b4a02b2902b44fe50cf9111863fabc4addf0
description: Users with Admin roles can add users and manage users and their roles in the Account Settings Users tab.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Add a User

Users with Admin roles can add users and manage users and their roles in the Account Settings Users tab.

In the Users tab, a Master Admin can also:

- Click the three dots menu, and select Disable User or Delete User.
- Click the three dots menu, Disable MFA, or Reset MFA.
- Click Export Users to CSV to download a CSV of users.
- Click Replace master admin to change the master admin user.

1. Go to Users in Account Setting.
2. Click Add User and scroll to the bottom of the page.
3. Enter an email address for the user.
4. Select a role from the drop-down list.
5. Select a Business Unit.
    
    You can change the Business Units membership later in the Account Settings page, Business Units tab.
6. Click Add User.
    
    The unverified user appears in the list. An email is sent to the user to verify the user credentials.

When you add a new user, they have 48 hours to verify their email address. If they don't verify, they will need to be removed, and added again as a new user.