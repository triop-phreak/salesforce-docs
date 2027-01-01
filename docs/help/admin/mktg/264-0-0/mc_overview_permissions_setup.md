---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 177e22a42e226ee99418ed0a524df75b8c0ba236f1b092abf9429589762d49ba
title: Permissions for Setting Up Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_permissions_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_permissions_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2c5eb9bf33317e8535651a94ef31541d317cb789823665a6abd81b8ed1a9eaa
description: Review the permissions that enable Setup and admin functionality in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Permissions for Setting Up Marketing Cloud Engagement

Review the permissions that enable Setup and admin functionality in Marketing Cloud Engagement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note Marketing Cloud was rebranded to Marketing Cloud Engagement. Some features and labels in the apps continue to refer to the old name.

All tasks on this page require the **Administration** | **General** | **Access** permission.

| Action | Recommended Role | Permissions |
| --- | --- | --- |
| Create a User | Marketing Cloud Admin | **Administration** | **Users** | **Create**, **Administration** | **Users** | **View** |
| Update a User | Marketing Cloud Admin | **Administration** | **Users** | **Update**, **Administration** | **Users** | **View** |
| Disable a User | Marketing Cloud Admin | **Administration** | **Users** | **Disable**, **Administration** | **Users** | **View** |
| Create a Business Unit | Marketing Cloud Admin | **Administration** | **Business Units** | **Create**, **Administration** | **Business Units** | **View**,**Administration** | **Users** | **Manage Business Units** |
| Update a Business Unit | Marketing Cloud Admin | **Administration** | **Business Units** | **Update**, **Administration** | **Business Units** | **View**,**Administration** | **Users** | **Manage Business Units** |
| Create an Installed Package | Marketing Cloud Admin | **Administration** | **Installed Package** | **Administer** |
| Edit an Installed Package | Marketing Cloud Admin | **Administration** | **Installed Package** | **Administer** |
| Enable Security Settings | Marketing Cloud Security Admin | **Administration** | **Account** | **Update Account and Security Settings** |
| Disable Security Settings | Marketing Cloud Security Admin | **Administration** | **Account** | **Update Account and Security Settings** |
| Create a Packaged Solution in Package Manager | Marketing Cloud Admin | **Package Manager** | **Package**, **Content Builder** | **Assets** | **Create**, **Content Builder** | **Assets** | **View**, **Content Builder** | **Assets** | **Update**, **View Access for packaged items** |
| Deploy a Packaged Solution in Package Manager | Marketing Cloud Admin | **Package Manager** | **Deploy**, **Content Builder** | **Assets** | **Create**, **Content Builder** | **Assets** | **View**, **View, Create, and Update Access for packaged items** |