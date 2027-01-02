---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20dbb0884e62bdaa69fd1a7e2379f88a8631567a0aab8dad064716df39553dc3
title: Set Permissions as You Publish a Data Source or Workbook
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/publish_workbooks_permissions_add.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/publish_workbooks_permissions_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5aa951525e7f43321365a19e68348085f2b9c12b680fc79856b31c8e609e622f
description: Set permissions for a workbook or data source during publishing.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Set Permissions as You Publish a Data Source or Workbook

As the publisher of a workbook or data source, you may be able to set permissions as part of the publishing process. Permissions allow or deny other users access to published content on Tableau Server or Tableau Cloud. For example, who can interact with views in a workbook, download a copy of a data source and so on.

Note that permissions are different than access to the data source. Accessing some data types requires signing in using a database name and password or embedding database credentials into the connection. For information, see [Set Credentials for Accessing Your Published Data](https://help.tableau.com/current/public/desktop/en-gb/publishing_sharing_authentication.htm).

When possible, it is best to use the default permission rules for the project where you are publishing your content. If you are publishing to a [locked project](https://help.tableau.com/current/server/en-gb/permissions.htm#lock-project-permissions), you won’t be able to modify the permissions. But if you are publishing content into a customisable project and there is a reason your content should have unique permissions, you can set permission rules during publishing.

## About setting permissions during publishing

When you start the publishing process, the dialog box shows the permissions that will be applied. By default, the content you publish follows the permission rules of project you are publishing to.

![As content owner, you can set permissions when you publish](/tableau/current/en-gb/public/desktop/en-gb/Img/publish-permissions3.png)

When you change permissions in the publishing dialog box, you are setting unique permission rules for the content you’re publishing. This means changes to the permission rules for the project will not impact your content. Depending on your environment, this might be as you intend, or it might conflict with the guidelines your administrator has set and have unintended consequences.

### Tips for deciding whether to set permissions on content

- **Learn your organisation’s practices**
    
    Consult with your Tableau administrator to learn the guidelines for your organisation. It’s common (and recommended) practice for an administrator to lock permissions to the project. If you work in such an environment, you will not be able to set unique permissions for your content. And be aware, even if you set permissions during publishing, the person who manages permissions on the server might change these settings afterwards.
- **Know the consequences of setting explicit permissions**
    
    In addition to the potential conflicts described earlier, unique permissions on some content requires extra maintenance to keep track of which content has exceptions, and which exceptions are applied.
- **Publish quickly by accepting the default permissions settings**
    
    If necessary, you or your administrator can update permissions on the server afterwards, where you have a more comprehensive view into the effects of your changes.

## How to set permissions during publishing

1. In the publishing dialog box, next to the summary that indicates the current settings, click Edit.
    
    ![Edit permissions during publishing](/tableau/current/en-gb/public/desktop/en-gb/Img/publish-permissions1.png)
2. In the popup that appears, do one of the following:
    
    - To set custom capabilities or assign a role explicitly, select an existing user or group and click Edit, or click Add.
        
        In the Add/Edit Permissions dialog box, make your changes.
        
        Click Apply to save changes and keep the dialog box open to configure another user or group. Click OK to close the dialog box.
    - To remove a permission rule, select the user or group, and then click Remove.

## Assign permission templates

When you publish content, you can assign any of the following [templates](https://help.tableau.com/current/server/en-gb/permissions.htm#permission-capabilities) to a selected user or group:

- View: Allows the user basic access to the content, such as filtering a workbook or connecting to a data source.
- Explore: Allows the user all capabilities from the View template as well as additional functionality, such as web editing a workbook or downloading a data source.
- Publish: Allows the user the ability to overwrite the content (such as via web editing and saving over the original). This will also give them ownership of the content.
- Administer: Allows the user the ability to manage the content, such as deleting it and setting permissions.