---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d65fc0baf3a3b43491603fb1a582ed6e17a6c160daddd8ef4834392b3c033b43
title: Publish a Virtual Connection and Set Permissions
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/dm_vconn_publish_save.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/dm_vconn_publish_save.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72b62a1be4558620eee670a01a6081a9d6a76c0b7cab2098246c91a1db5bba53
description: Publish a virtual connection and set permissions so others can use it.
products:
  - Tableau Data Management
---
[Skip to main content](#main-content)

# Publish a Virtual Connection and Set Permissions

When you work in the virtual connection editor, your changes are automatically saved as a draft while you work. To share a new virtual connection with other users, you need to publish it.

## Save a draft

You can manually save a draft of the connection by clicking the save icon ![Save icon](/tableau/current/en-us/server-linux/en-us/Img/ipa_Save_16px_medium.png) in the toolbar or by selecting File \> Save Draft from the menu.

When editing a published virtual connection, the connection stays available to users in its current published state. You can save your updates as a draft while you work on the connection in the editor. To share the updates to the virtual connection with other users, you need to publish it.

### Draft in progress

If you close the editor while updating a published virtual connection, the next time you open the connection in the editor within seven days, you have the option of continuing to make edits to the existing draft, starting a new draft, or opening the connection in its current published state by clicking Cancel.

![Draft Already Exists message](/tableau/current/en-us/server-linux/en-us/Img/dm_vconn_draft_exists.png)

To return to a draft version of an unpublished virtual connection, you need to manually save the URL of the draft **before** you close the editor. You can use the URL to open the draft in the editor the next time you want to work on the connection within seven days. For example:

`https://yourserver.test.com/published-connection-editor/?draft=d1789edc-5d9f-40ae-988d-9fc879f37a98`

## Publish the connection

To publish a new connection:

1. Click the Publish button in the upper right corner of the editor or select File \> Publish from the menu.
2. In the Publish dialog box:
    1. Type a name in the Name field.
    2. Select a project to save the connection to.
3. Click Publish.

To publish an updated connection, click the Publish button in the upper right corner of the editor or select File \> Publish from the menu.

## Set permissions on a virtual connection

After you publish a virtual connection, you need to set the permissions so that others can use it. By default, all users can View the connection, in other words, see it listed under Virtual Connections in Tableau, but unless you set the Connect capability to Allowed, only you and administrators can use the virtual connection. For more information on the Connect capability, see [Permissions](https://help.tableau.com/current/server-linux/en-us/dm_vconn_overview.htm#VConnOverviewPermissions).

To set permissions:

1. Navigate to the virtual connection.
2. Open the Actions menu (...) and click Permissions.
3. Check the box under the Connect icon so that connect is allowed for all users.
    
    ![Connect Allowed permission check box](/tableau/current/en-us/server-linux/en-us/Img/dm_vconn_connect_allowed.png)
    
    > [!TIP]
    > 
    > You can add additional rules if you want to grant the permission only to certain users or groups.
4. Click Save.

For more information about permissions on Tableau content, see [Permissions](https://help.tableau.com/current/server-linux/en-us/permissions.htm#contentlevel-permissions). For information on embedding passwords when you publish Tableau content such as a data source or workbook that uses a virtual connection, see [Virtual connections](https://help.tableau.com/current/server/en-us/publishing_sharing_authentication.htm#virtual-connection-embedded-password) in the Tableau Server help.

## Who can do this

To publish a virtual connection or set permissions, you must

- have credentials to the database that the virtual connection connects to, and
- be a server or site administrator, or a Creator.

## Next step

After you publish a virtual connection and set its permissions, you can [Use a Virtual Connection](https://help.tableau.com/current/server-linux/en-us/dm_vconn_use.htm) .