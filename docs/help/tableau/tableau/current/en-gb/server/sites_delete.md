---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a581076bf9e91c4d167e8d6129a492a4436c2d5fd0f4ad320590b4375e32ce52
title: Add or Delete Sites
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/sites_delete.md
canonical_url: https://help.tableau.com/current/server/en-gb/sites_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a0719df544deb05321620c830a1c3b81d1d5f311e7d19dacaa274093c6a31e5c
description: Add or delete sites on Tableau Server.
---
[Skip to main content](#main-content)

# Add or Delete Sites

Tableau Server comes with one site named Default. Server administrators can add or delete sites as the needs of an organisation change.

## Add a site

1. Do one of the following:
    
    - If you’re adding a site to the server for the first time, select **Settings** > **Add a Site**, and then click **Add a Site**.
        
        ![Add a Site option with instructions to host multiple sites on Tableau Server.](/tableau/current/en-gb/server/en-gb/Img/sites_add_ss.png)
    - If you’ve added sites before, in the site menu, click **Manage All Sites**, and then click **New Site**.
        
        ![Tableau Cloud option to add a New Site.](/tableau/current/en-gb/server/en-gb/Img/sites_add_multi.png)
2. [Edit the site's settings](https://help.tableau.com/current/server/en-gb/sites_add.htm) to customize it for your organization.

## Delete sites

Server administrators can delete sites that have been added to Tableau Server. Deleting a site also removes workbooks and data sources that were published to the site, as well as users. If a user belongs to additional sites, they will not be removed. To permanently delete a user, go to the Server Users page.

**Note:** The Default site cannot be deleted.

1. On the site menu, click **Manage all sites**, and then click **Sites**.
2. Select the site you want to remove, and then on the Actions menu, click Delete.
3. Click **Delete** in the confirmation dialog box that appears.