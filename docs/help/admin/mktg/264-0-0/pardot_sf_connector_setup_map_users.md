---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dedd1382a39b69d43418d471dabd77861967bf87afbab8e989396b106ce4a5f9
title: Map Salesforce and Account Engagement Usernames
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_map_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_map_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b0587f884b5a042982a0319d275a0dec1cd3192313a74880832007cc121ddf3
description: If you have existing Account Engagement users, map them to their user record in Salesforce before you proceed with Salesforce User Sync. If users aren’t mapped, the system ignores those users and they don’t sync. For business units without User Sync, map users and then enable Salesforce Single Sign-on (SSO). Salesforce credentials are required to access Account Engagement.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Map Salesforce and Account Engagement Usernames

If you have existing Account Engagement users, map them to their user record in Salesforce before you proceed with Salesforce User Sync. If users aren’t mapped, the system ignores those users and they don’t sync. For business units without User Sync, map users and then enable Salesforce Single Sign-on (SSO). Salesforce credentials are required to access Account Engagement.

1. Open the user record that you want to work with.
2. From the CRM Username dropdown, select the user’s Salesforce username.
3. Save the user.
4. Click **verify now** in the CRM Username row of the user record.

Repeat these steps for each user you want to map.

#### See Also

- [Set Up Salesforce Single Sign-On for Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_sso.htm&release=264.0.0&type=5 "If you don’t use Salesforce User Sync, manually enable Salesforce single sign-on (SSO) to allow users access to Account Engagement. SSO lets users log in to Account Engagement with their Salesforce credentials.")
- [Create Account Engagement Users](https://help.salesforce.com/s/articleView?id=mktg.pardot_users_create_users.htm&release=264.0.0&type=5 "If you don’t use Salesforce User Sync to manage users, you can create users in Account Engagement. To access the app, users must be linked to a Salesforce user and have Salesforce single sign-on (SSO) enabled. Before you add Account Engagement users, verify that they have Salesforce credentials.")