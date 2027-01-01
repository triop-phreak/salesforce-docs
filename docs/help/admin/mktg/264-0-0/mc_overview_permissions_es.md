---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eeb0771393161fcb9ba420ea5abc40c6627041e344e8a7e97df1f9968d0ec2d6
title: Permissions for Email Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_permissions_es.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_permissions_es.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89f2a0a31d1af71cdbe68582953d171d2c9266d51b55c6cacb16df6618b04989
description: Review the permissions that enable Email Studio functionality in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Permissions for Email Studio

Review the permissions that enable Email Studio functionality in Marketing Cloud Engagement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note Marketing Cloud was rebranded to Marketing Cloud Engagement. Some features and labels in the apps continue to refer to the old name.

All tasks on this page require the **Email Studio** | **General** | **Access, View** permission.

| Action | Recommended Role | Permissions |
| --- | --- | --- |
| Select a shared audience for a send activity or interaction | Marketing Cloud Channel Manager | **Email** | **Shared Folders** | **Shared Data Extension Folders** | **View** |
| Select a shared suppression list for a send activity or interaction | Marketing Cloud Channel Manager | **Email** | **Shared Folders** | **Shared Suppression List Folders** | **View** |
| Select a shared publication list for a send activity or interaction | Marketing Cloud Channel Manager | **Email** | **Shared Folders** | **Shared Publication List Folders** | **View** |
| Select a shared Salesforce data extension for a send activity or interaction | Marketing Cloud Channel Manager | **Email** | **Shared Folders** | **Shared Salesforce Data Extension Folders** | **View** |
| Select the All Subscribers list as a publication list for a send activity or interaction | Marketing Cloud Channel Manager | **Email** | **Subscribers** | **All Subscribers** | **View** |
| Select a data extension for a send activity or interaction | Marketing Cloud Channel Manager | **Email** | **Subscribers** | **Data Extension** | **View** |
| Select a list for a send activity or interaction | Marketing Cloud Channel Manager | **Email** | **Subscribers** | **List** | **View** |
| Select a publication list for a send activity or interaction | Marketing Cloud Channel Manager | **Email** | **Subscribers** | **Publication List** | **View** |
| Select a suppression list for a send activity or interaction | Marketing Cloud Channel Manager | **Email** | **Subscribers** | **Suppression List** | **View** |
| Select a group for a send activity or interaction | Marketing Cloud Channel Manager | **Email** | **Subscribers** | **Group** | **View** |
| Select a Salesforce data extension for a send activity or interaction | Marketing Cloud Channel Manager | **Email** | **Subscribers** | **Salesforce Data Extension** | **View** |
| Select a tracking directory when configuring delivery settings | Marketing Cloud Channel Manager | **Email** | **Tracking** | **View** |
| Access Content Builder via Email Studio | Marketing Cloud Channel Manager | **Email** | **Content** | **Email** | **View** |
| View Email Activity content in Email Studio | Marketing Cloud Channel Manager | **Email** | **Content** | **Email** | **View** |

- **[Permissions for Email Studio Roles](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_email_studio_roles.htm&release=264.0.0&type=5)**  
    Email Studio uses classic roles and permissions to assign Email Studio functionality manually. For Default Permissions, All refers to all permissions enabled for the specified feature. Although you can edit these permissions, we can’t restore there default permissions after changes are made.