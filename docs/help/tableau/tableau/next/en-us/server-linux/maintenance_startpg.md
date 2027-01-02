---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15b5b9d715a001ec1cae6276cf07577d11f7666d1aa9975c56fdff5fa73041ec
title: Set the Default Start Page for All Users
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/maintenance_startpg.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/maintenance_startpg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a447bc7d915581698da280fa0bea86f822e7b658dc9514259c1f5d803f29913
description: Set the default start page for all users on a Tableau Cloud site.
---
[Skip to main content](#main-content)

# Set the Default Start Page for All Users

In a new deployment, when users sign in to the Tableau Server web authoring environment, they are taken to the Home screen, which displays a role-based welcome banner. Home also displays recent views, favorites, and the site's most-viewed content. As the server administrator, you can change users’ default landing page at the server and site level. For example, you can show all workbooks, and when the user signs in, they see the workbooks they have access to.

### To set the default start page for all users

1. Display the page or filtered view you want to be the default page users see when they sign in to the site.
2. Select your profile icon in the upper right area of the page.
3. To set the start page for:
    
    - All users on a site: click Set as Start Page and For Users on this Site.
    - All users on the server: click Set as Start Page and For All Server Users.
    
    ![Menu to set the start page for all server users.](/tableau/next/en-us/server-linux/en-us/Img/maintenance_set_defaultpg.png)

## User-set start pages and hierarchy

Users can set their own start pages from their profile icon, and can reset their start pages in their account settings (see [Access Your Profile and Account Settings](https://help.tableau.com/current/pro/desktop/en-us/help.htm#useracct.htm)).

If a user sets their own start page, it will override any start page set by a server administrator. The next time that user signs in, they will land on the start page they've set. If a server administrator sets start pages for both a server and a site, users will default to the start page set for themselves (if any), then the site start page, then the server start page. If neither a user or an administrator has set a start page, users will default to Home.