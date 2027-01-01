---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c95134015f30d54fa0ead49c2aae8ff5c08896fc300a32e6a31dd4ec2733fc6b
title: Linking Sales Emails and Alerts Users to Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_engage_link_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_engage_link_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c3ae109612b02be7a4b83316bef1cf1a3826bf3df133dd383252bc54fe79ec8
description: To access Sales Emails and Alerts features in Salesforce, users must be linked to an Account Engagement user.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Linking Sales Emails and Alerts Users to Account Engagement

To access Sales Emails and Alerts features in Salesforce, users must be linked to an Account Engagement user.

You can link users in a few ways.

- Enable Salesforce User Sync. See [Manage Users with Salesforce User Sync](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_user_sync_parent.htm&release=264.0.0&type=5 "Salesforce User Sync is the simplest way to manage Account Engagement user access. This feature permanently transfers user management to Salesforce so that you can add or remove Account Engagement users from Salesforce Marketing Setup.").
- Map existing users individually. See [Map Salesforce and Account Engagement Usernames](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_map_users.htm&release=264.0.0&type=5 "If you have existing Account Engagement users, map them to their user record in Salesforce before you proceed with Salesforce User Sync. If users aren’t mapped, the system ignores those users and they don’t sync. For business units without User Sync, map users and then enable Salesforce Single Sign-on (SSO). Salesforce credentials are required to access Account Engagement.").
- Create and map users individually. See [Create Account Engagement Users](https://help.salesforce.com/s/articleView?id=mktg.pardot_users_create_users.htm&release=264.0.0&type=5 "If you don’t use Salesforce User Sync to manage users, you can create users in Account Engagement. To access the app, users must be linked to a Salesforce user and have Salesforce single sign-on (SSO) enabled. Before you add Account Engagement users, verify that they have Salesforce credentials."). To keep Sales Emails and Alerts users from logging in directly to Account Engagement, deselect **Send Activation Email**.
- Import and map users in bulk. Export the users you want to link from Salesforce, and keep only the First Name, Last Name, Username, and Email columns. Add a Role column, and choose user roles for each user. Import the users in Account Engagement and enable single sign-on (SSO). For instructions, see [Import Users](https://help.salesforce.com/s/articleView?id=mktg.pardot_users_import_users.htm&release=264.0.0&type=5 "You can create or update up to 50 users at once by importing a CSV file.").