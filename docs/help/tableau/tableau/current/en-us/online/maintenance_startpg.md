---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ee65e6b377d3cc2f7aa0ba69675b2cdb632ee1636571b837ec0b70523ac8c31
title: Set the Default Start Page for All Users
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/maintenance_startpg.md
canonical_url: https://help.tableau.com/current/online/en-us/maintenance_startpg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: edee25476dd3541af1133204778b85e07dc60de20355ce8a71f298ae682970de
description: Set the default start page for all users on a Tableau Cloud site.
---
[Skip to main content](#main-content)

# Set the Default Start Page for All Users

In a new site, when users sign in to the Tableau Cloud web authoring environment, they are taken to the Home screen, which displays a role-based welcome banner. Home also displays recent views, favorites, and the site's most-viewed content. As the administrator, you can change users’ default landing page at the site level. For example, you can show all workbooks, and when the user signs in, they see the workbooks they have access to.

### To set the default start page for all users

1. Display the page or filtered view you want to be the default page users see when they sign in to the site.
2. Select your profile icon in the upper right area of the page.
3. To set the start page for all users on a site, click Set as Start Page and For Users on this Site.

## User-set start pages and hierarchy

Users can set their own start pages from their profile icon, and can reset their start pages in their account settings (see [Access Your Profile and Account Settings](https://help.tableau.com/current/pro/desktop/en-us/help.htm#useracct.htm)).

If a user sets their own start page, it will override any start page set for the site. The next time that user signs into Tableau Cloud, they will land on the start page that they've set. If neither a user or an administrator has set a start page, users will default to Home.