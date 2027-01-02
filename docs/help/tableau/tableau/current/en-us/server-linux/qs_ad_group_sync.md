---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8199d903b84e7c45e4bb2e9d1d5d5922cc64241eb026236a71e059d34c7dfb87
title: Synchronize All Active Directory Groups on a Schedule
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/qs_ad_group_sync.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/qs_ad_group_sync.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c0482504d11ed41a5eb03b1b8383cf72acecd4634342825659c77192299fd2b
description: Synchronize all Active Directory groups on Tableau Server on a schedule.
---
[Skip to main content](#main-content)

# Synchronize All Active Directory Groups on a Schedule

After you import Active Directory groups in Tableau Server, you can make sure they stay synchronized in Tableau Server by setting up a schedule. You can also synchronize all Active Directory groups on the server on-demand, at any time. The minimum site role setting for the group is applied when users are synchronized.

**Note:** In the context of user and group synchronization, Tableau Server configured with LDAP identity store is equivalent to Active Directory. Active Directory synchronization features in Tableau Server function seamlessly with properly configured LDAP directory solutions.

Beginning in versions 2021.1.23, 2021.2.21, 2021.3.20, 2021.4.15, 2022.1.11, 2022.3.3, 2023.1, you can set a maximum time limit for how long a scheduled group synchronization can take before it gets canceled. The default time limit is 4 hours. For more information, see [backgrounder.timeout.sync\_ad\_group](https://help.tableau.com/current/server-linux/en-us/cli_configuration-set_tsm.htm#backgrounder_timeout_ad_group_sync).

## 1 Set a minimum site role for synchronization

In a site, click Groups. Select a group, and then click Actions\> Minimum Site Role. Select the minimum site role, and then click Change Site Role. Server and site administrators can set the minimum site role for group users to be applied during Active Directory synchronization. If you don't set a minimum site role, new users are added as Unlicensed.

![A dropdown menu with options to change a site role for a group.](/tableau/current/en-us/server-linux/en-us/Img/qs_adsync_1.png)

Synchronizing can promote a user's site role, but will never demote a user's site role.

## 2 Set the schedule

Server administrators can enable synchronization for all Active Directory groups on the General tab of the Settings page for the server. Enable synchronization, select the frequency settings, and then click Save.

![A form with options to set up Active Directory synchronization on a regular schedule.](/tableau/current/en-us/server-linux/en-us/Img/qs_adsync_2.png)

All Active Directory groups on the server are synchronized according to the same schedule.

## 3 Run synchronization on-demand (optional)

On the General tab of the Settings page, click Synchronize All Groups to synchronize all Active Directory groups on Tableau Server immediately. Click this button at any time to ensure new users and changes are reflected in all Active Directory groups on the server.

![A form with setting options for Active Directory synchronization, including option to synchronize all groups.](/tableau/current/en-us/server-linux/en-us/Img/qs_adsync_3.png)

Click Synchronize All Groups to synchronize all Active Directory groups on the server outside of a schedule.

## 4 View the status of synchronization tasks

Server and site administrators can view the results of Active Directory synchronization jobs in the **Background Tasks for Non Extracts** administrative view. On the server or in a site, click Status. Under Analysis, click Background Tasks for Non Extracts and filter on the Queue Active Directory Groups Sync and Sync Active Directory Group tasks.

![Server Status window showing background tasks running on the server.](/tableau/current/en-us/server-linux/en-us/Img/groups_adsync_viewtasks.png)

**Queue Active Directory Groups Sync** queues the **Sync Active Directory Group** tasks to be run.