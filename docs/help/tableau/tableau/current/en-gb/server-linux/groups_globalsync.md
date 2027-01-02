---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca0bd6f8703d4586df3b8108f19fc250a97783663ca02e5d1a7da074a71fb14c
title: Synchronise External Directory Groups on the Server
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/groups_globalsync.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/groups_globalsync.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88b00e7febe1ffcb87c73b53fad48f28f094e69785334baaff221a955030a9da
description: Synchronize all external directory groups on Tableau Server on a schedule or on demand.
---
[Skip to main content](#main-content)

# Synchronise External Directory Groups on the Server

As a server administrator, you can synchronise all external directory (such as Active Directory) groups (that have been configured on Tableau Server) on a regular schedule or on-demand on the General tab of the Settings page for the server.

![Active Directory Synchronisation screen.](/tableau/current/en-gb/server-linux/en-gb/Img/groups_adsync_globalsettings.png)

**Note:** In the context of user and group synchronisation, Tableau Server configured with LDAP identity store is equivalent to Active Directory. Active Directory synchronisation features in Tableau Server function seamlessly with properly configured LDAP directory solutions.

## Before you begin

Before synchronising groups as described in this topic, you must first import the external directory group into Tableau Server. See [Create Groups via Active Directory](https://help.tableau.com/current/server-linux/en-gb/groups_create_ad.htm).

## Synchronise external directory groups on a schedule

1. **Single-site**: Click Settings\> General.
    
    **Multisite**: In the site menu, click **Manage All Sites** and then click Settings\> General.
2. Scroll down the page to Active Directory Synchronisation, and then select Synchronise Active Directory groups on a regular schedule.
    
    ![Active Directory Synchronisation screen with options for scheduling frequency.](/tableau/current/en-gb/server-linux/en-gb/Img/groups_adsync_globalsettings_schedule.png)
3. Select the frequency and time of synchronisation.
4. Click Save.

**Note:** Beginning in versions 2021.1.23, 2021.2.21, 2021.3.20, 2021.4.15, 2022.1.11, 2022.3.3 and 2023.1, a default time limit of 4 hours limits how long a scheduled group synchronisation can take before it is cancelled. A server administrator can change this time limit if your scheduled synchronisation is of very large groups, or taking longer than the default. For more information, see [Synchronise All Active Directory Groups on a Schedule](https://help.tableau.com/current/server-linux/en-gb/qs_ad_group_sync.htm) and [backgrounder.timeout.sync\_ad\_group](https://help.tableau.com/current/server-linux/en-gb/cli_configuration-set_tsm.htm#backgrounder_timeout_ad_group_sync).

## Synchronise all external directory groups on demand

At any time, you can synchronise external directory (such as Active Directory) groups with Tableau Server to ensure that new users and changes in the external directory are reflected in all external directory groups on Tableau Server.

1. **Single-site**: Click Settings\> General.
    
    **Multisite**: In the site menu, click **Manage All Sites**, and then click Settings\> General.
    
    ![Active Directory Synchronisation screen with a ticked box for synchronising Active Directory groups on a regular schedule.](/tableau/current/en-gb/server-linux/en-gb/Img/groups_adsync_globalsettings_manual.png)
2. Under Active Directory Synchronisation, click Synchronise All Groups.

## View synchronisation activity

You can view the results of synchronisation jobs in the **Background Tasks for Non Extracts** administrative view. **Queue Active Directory Groups Sync** is the task that queues and indicates the number of **Sync Active Directory Group** tasks to be run.

1. **Single-site**: Click Status.
    
    **Multisite**: In the site menu, click **Manage All Sites** and then click Status.
2. Click the Background Tasks for Non Extracts link.
3. Set the Task filter to include **Queue Active Directory Groups Sync** and **Sync Active Directory Group**.

You can quickly navigate to this administrative view by clicking the View synchronisation activity link in the Settings page for the server.

## Set the minimum site role for users in an external directory group

In the Groups - Details page, you can set the minimum site role for group users to be applied during Active Directory synchronisation.

This setting does not run synchronisation; instead, it sets the minimum site role to applied to the group every time synchronisation runs. The result is that when you synchronise external directory groups, new users are added to the site with the minimum site role. If a user already exists, the minimum site role is applied if it gives the user more access in a site. If you don't set a minimum site role, new users are added as Unlicensed by default.

**Note:** A user's site role can be promoted but never demoted based on the minimum site role setting. If a user already has the ability to publish, that ability will always be maintained. For more information on minimum site role, see [Site roles and Active Directory import and synchronisation](https://help.tableau.com/current/server-linux/en-gb/users_site_roles.htm#MinSiteRoleImport).

1. In a site, click Groups.
2. On the Groups page, select a group.
    
    Click Actions > Minimum Site Role.
3. Select the minimum site role, and then click **Change Site Role**.
    
    ![A dropdown menu with options to change a site role for a group.](/tableau/current/en-gb/server-linux/en-gb/Img/qs_adsync_1.png)

## What happens when users are removed in the source external directory? 

Users cannot be automatically removed from the Tableau Server through an external directory sync operation. Users that are disabled, deleted or removed from groups in the external directory remain on Tableau Server so that administrators can audit and reassign the user's content before removing the user's account completely. For more information, see [Sync behaviour when removing users from Active Directory](https://help.tableau.com/current/server-linux/en-gb/users_manage_ad.htm#Sync).

## Improving group synchronisation performance

External directory synchronisation is performed by the backgrounder process. The Backgrounder process is the same process that is used for managing and creating extracts, and is also used to generate subscription content. In large organisations with dynamic group membership and heavy extract usage, the external directory group synchronisation process may be disruptive. We recommend running group synchronisation during non-business hours.

By default, the Backgrounder process performs synchronisation in a serial operation. This means that each group is synchronised, one after the other, in a single Backgrounder process. If you are running multiple instances of Backgrounder processes either on a single Tableau Server or across a distributed deployment, consider enabling parallel processing for external directory synchronisation. When parallel Backgrounder processing is enabled, the group synchronisation is distributed across multiple Backgrounder processes for better performance.

To enable parallel backgrounder processing for group synchronisation, open TSM CLI and enter the following commands:

`tsm configuration set -k backgrounder.enable_parallel_adsync -v true`

`tsm pending-changes apply`