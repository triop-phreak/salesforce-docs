---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46581359525e90f58c1c777f4a470c27c29f9a5eca44b16a189c3417da200911
title: Add or Delete Sites
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/sites_delete.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/sites_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5ee3b296a6a5f0e507ba732957c84fb29ff0b4ce80ed1544931984a1a14d7a2
description: Add or delete sites on Tableau Server.
---
[Skip to main content](#main-content)

# Add or Delete Sites

Tableau Server comes with one site named Default. Server administrators can add or delete sites as the needs of an organization change.

## Add a site

1. Do one of the following:
    
    - If you’re adding a site to the server for the first time, select **Settings** > **Add a Site**, and then click **Add a Site**.
        
        ![Add a Site option with instructions to host multiple sites on Tableau Server.](/tableau/current/en-us/server-linux/en-us/Img/sites_add_ss.png)
    - If you’ve added sites before, in the site menu, click **Manage All Sites**, and then click **New Site**.
        
        ![Tableau Cloud option to add a New Site.](/tableau/current/en-us/server-linux/en-us/Img/sites_add_multi.png)
2. [Edit the site's settings](https://help.tableau.com/current/server-linux/en-us/sites_add.htm) to customize it for your organization.

## Delete sites

Server administrators can delete sites that have been added to Tableau Server. Deleting a site also removes workbooks and data sources that were published to the site, as well as users. If a user belongs to additional sites, they will not be removed. To permanently delete a user, go to the Server Users page.

**Note:** The Default site cannot be deleted.

1. On the site menu, click **Manage all sites**, and then click **Sites**.
2. Select the site you want to remove, and then on the Actions menu, click Delete.
3. Click **Delete** in the confirmation dialog box that appears.