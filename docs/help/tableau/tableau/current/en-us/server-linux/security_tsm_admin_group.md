---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd10ff0754ee1ee31235346fdf6e05904f919a4f2328b46c44276247e5c7b41f
title: Configure a Custom TSM Administration Group
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/security_tsm_admin_group.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/security_tsm_admin_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba7c780c314f2a6cf86d59342584820b2fef4360723675bb7b9b397b9bff3d72
description: Configure a custom TSM administration group on Tableau Server.
---
[Skip to main content](#main-content)

# Configure a Custom TSM Administration Group

This topic describes how to configure a custom TSM administration group.

By default, the Tableau Server installation process creates a group called `tsmadmin`. Users in this group are authorized as administrators of TSM. You can change this default group during installation. See [Help Output for initialize-tsm Script](https://help.tableau.com/current/server-linux/en-us/initialize_tsm-h.htm).

If you have already installed Tableau Server and wish to change the group used for TSM administration, follow the procedure in this topic.

You can configure Tableau Server to use an arbitrary group as a custom TSM administration group. Once configured, any user that is a member of the custom group will be able to administer TSM.

## Step 1: Create the new group

Create a new group on your computer. Do not change the permissions on the default group as created by Linux.

## Step 2: Configure Tableau Server

The custom TSM administration group name is stored in the `tsm.authorized.groups` configuration key. If you want to specify a group name (other than `tsmadmin`) then you will need to update the `tsm.authorized.groups` configuration key and then restart Tableau Server.

Use the tsm configuration set command to set the group name value. For example, to change the TSM administrative group name to `myadmingroup`, run the following commands:

tsm configuration set -k tsm.authorized.groups -v myadmingroup

tsm pending-changes apply

**Notes**

- Setting the `tsm.authorized.groups` configuration key overwrites any existing value stored on that key.
- If you have users in the existing `tsmadmin` group, and you overwrite the `tsm.authorized.groups` configuration key with a new value, then the users in the existing `tsmadmin` group will no longer be authorized for TSM.
- You can specify multiple groups by entering a comma-separated list of group names as the value.

## Step 3: Add users to the new group

After you finished setting `tsm.authorized.groups`, any user in the new group(s) that you have specified will have full TSM administrative rights on Tableau Server.