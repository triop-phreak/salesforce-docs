---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c681b62013e8e9ebe1f4d479efc8df1d50e2e5397a0b05ca7de79d90415a20ef
title: Set the Language for Invitation Emails
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/email_language.md
canonical_url: https://help.tableau.com/current/online/en-gb/email_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef8afb7483b27595126ad2b5866fbd22acc8d655d704335303298835c40625bc
description: Set the default language for invitation emails.
---
[Skip to main content](#main-content)

# Set the Language for Invitation Emails

You can set the default language for site invitation emails, also referred to as welcome notifications, sent to new users when you add them to your Tableau Cloud site or Tableau Cloud Manager (TCM) tenant. Set a single language for invitation email notifications or set a language per user through the Tableau REST API or TCM REST API.

## Method 1: Configure site-level default language (Tableau Cloud only)

The site-level Email Language setting gives all site invitation email notifications a predictable language. New invitation email notifications use the default language for any user who doesn’t have an individual language configured (all new users). If no default language is set, the user’s invitation email notification is sent in English (US).

1. Sign in to [Tableau Cloud](https://online.tableau.com/) as a site admin.
2. From the left navigation pane, go to Settings and scroll to Email Language.
3. From the Language drop-down menu, select the language you want to use for site invitation email notifications.
4. Click Save.

## Method 2: Configure language for user

This per-user method lets you configure the language for individual users, such as members of a regional team. If no language is set for the user, the user’s invitation email notification is sent in English (US).

### Tableau Cloud

As site admin, you can use the Tableau REST API to set the language for a specific user. A language configured this way overrides the site-level Email Language setting for that user’s invitation email notification.

For more information, see [Add User to Site](https://help.tableau.com/current/api/rest_api/en-gb/REST/rest_api_ref_users_and_groups.htm#add_user_to_site) and [Update User](https://help.tableau.com/current/api/rest_api/en-gb/REST/rest_api_ref_users_and_groups.htm#update_user) methods.

### Tableau Cloud Manager (TCM)

As a cloud administrator, you can use the TCM REST API to set the language for a specific user on the tenant and site. Setting the language for the TCM user (cloud administrator) sets the language for the tenant-level invitation email notification. Setting the language for a site user also sets the language for the site-level invitation email notification and overrides the default site-level Email language setting that might be set.

For more information, see [Add Tenant User](https://help.tableau.com/current/api/cloud-manager/en-gb/reference/index.html#tag/User-Methods/operation/createUserWithMultiRole) and [Update Tenant User](https://help.tableau.com/current/api/cloud-manager/en-gb/reference/index.html#tag/User-Methods/operation/modifyUserWithMultiRole) methods.