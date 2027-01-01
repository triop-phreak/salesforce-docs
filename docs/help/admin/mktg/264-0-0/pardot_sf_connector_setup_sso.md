---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ddef4679ec686ba082c246900d95ec4bd0d72f8ba4b67c238ca3abaea271d70
title: Set Up Salesforce Single Sign-On for Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_sso.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_sso.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4074f53fb33f7c523e2c4c742208e5cee5810df71b3575f839bf41019d20275f
description: If you don’t use Salesforce User Sync, manually enable Salesforce single sign-on (SSO) to allow users access to Account Engagement. SSO lets users log in to Account Engagement with their Salesforce credentials.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Set Up Salesforce Single Sign-On for Account Engagement

If you don’t use Salesforce User Sync, manually enable Salesforce single sign-on (SSO) to allow users access to Account Engagement. SSO lets users log in to Account Engagement with their Salesforce credentials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

Before you enable SSO for users, make sure they’re mapped to the correct Salesforce username.

1. Open the Users page. Select **Admin** (**Account Engagement Settings** in the Lightning app), and then **User Management** | **Users**.
2. Select the users who need SSO enabled.
3. From the dropdown under the table, select **Enable Salesforce single sign-on**.

After SSO is enabled, users log in and out of Account Engagement with their Salesforce credentials. If a user signs out of the Account Engagement app, their Salesforce session can still be active. To completely log out, users must log out of Salesforce.

#### See Also

- [Map Salesforce and Account Engagement Usernames](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_map_users.htm&release=264.0.0&type=5 "If you have existing Account Engagement users, map them to their user record in Salesforce before you proceed with Salesforce User Sync. If users aren’t mapped, the system ignores those users and they don’t sync. For business units without User Sync, map users and then enable Salesforce Single Sign-on (SSO). Salesforce credentials are required to access Account Engagement.")
- [Import Users](https://help.salesforce.com/s/articleView?id=mktg.pardot_users_import_users.htm&release=264.0.0&type=5 "You can create or update up to 50 users at once by importing a CSV file.")