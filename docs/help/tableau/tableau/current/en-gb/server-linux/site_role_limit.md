---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b60352c01a89cab2a3fd447e6f66c00ea423e3a1e12a86ac8627500bec9dd7f6
title: Manage Site Role Limits
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/site_role_limit.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/site_role_limit.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b2c6b489a0e2d6242bfa02fbad3e2aabc4618b5170cb3877d38779a5ee32e35b
description: Set maximum license limits per site role on a Tableau Server site.
---
[Skip to main content](#main-content)

# Manage Site Role Limits

Server administrators can create site role limits to set a maximum number of licences of each type (Creator, Explorer or Viewer) that can be consumed on a given site. After a server administrator sets a site role limit, site administrators can add users (thereby automatically consuming licences) up to that site role limit. If a user is a member of multiple sites across the server, then that user will count against each site's role limit, but will only consume one licence (which corresponds to the highest site role they have on the server). Server administrators do not count against site role limits.

To learn more about the capabilities of each site role, see User-based licences in the Tableau Server help [Licensing Overview](https://help.tableau.com/current/server-linux/en-gb/license_server_overview.htm#userbased-licenses). For information for server administrators on how to set up site role limits, see [Site Settings Reference](https://help.tableau.com/current/server-linux/en-gb/sites_add.htm).

## Create role limits on a site

Before you can enable site administrators to manage their users, you can View Server Licences to determine how to allocate licences across the Server, or Add Capacity for new users to the Server.

Server administrators can configure site role limits through the Settings page in the web UI, or through the [REST API.](https://help.tableau.com/v2020.1/api/rest_api/en-us/REST/rest_api_whats_new.htm#whats-new-rest-api-37-for-tableau-server-20201-and-tableau-online)

To set a site role limit on a site:

1. Go to the General tab of the Settings page for your site.
    - If you have a single site, on the side navigation, click Settings and General.
    - If you have multiple sites, select the site you want to configure and click Settings and General.
2. Under Managing Users, specify that Server and site administrators can add and remove users.
3. Under Limit the number of users to: select Site Role Limit
4. Set a limit for Creators, Explorers and Viewers.
5. Click Save

Server administrators can set site role limits within the following restrictions:

- A site role limit cannot exceed the number of licences of that type that have been activated on the server
- A site role limit cannot be less than the number of users of that site role already present for that site
- If a limit is set for any licence type, a limit must be set for every licence type.
- If the limit for a role is left blank, the server licence limit is used.

## When site role limits are met

If a user is added to a site as an Explorer, they will consume an Explorer licence, unless the site has met its role limit set for Explorer. When this happens, a few different things can occur:

- If there are available licences at a higher tier, the user will be added to the site as an Explorer, but will consume a Creator licence.
- If no higher licences are available, the user is added to the site as an Unlicensed user.

Site role limits can be affected by users consuming licences that are different than their given site roles (Viewers consuming Explorer licences, for example). In this case, administrators can unlicense those users, then update the site role quotas. For more information on how to troubleshoot licensing issues, see [Troubleshoot Licensing](https://help.tableau.com/current/server-linux/en-gb/unlicensed.htm).