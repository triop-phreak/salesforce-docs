---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dd3e5db388f4bb815cab9c8a66a15b83e3b11fabfa826175f0df8e840c13b16
title: Permissions for MobileConnect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_permissions_mc.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_permissions_mc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 891dabb71925ebc13aad7320e653fd6a0fdb88d7aadbe7d0cd7a2ad299fa7db0
description: Review the permissions that enable MobileConnect functionality in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Permissions for MobileConnect

Review the permissions that enable MobileConnect functionality in Marketing Cloud Engagement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note Marketing Cloud was rebranded to Marketing Cloud Engagement. Some features and labels in the apps continue to refer to the old name.

All tasks on this page require the **MobileConnect** | **General** | **Access** permission.

| Action | Recommended Role | Permissions |
| --- | --- | --- |
| Create a Message | Marketing Cloud Content Editor/Publisher | **MobileConnect** | **Message** | **Create & Edit** |
| Manage Messages | Marketing Cloud Content Editor/Publisher | **MobileConnect** | **Message** | **Create & Edit** |
| Import and Manage Contacts | Marketing Cloud Content Editor/Publisher | **Contact Builder** | **Access**, **Contact Builder** | **View All Contacts** |
| Create a Filtered List of Contacts | Marketing Cloud Admin | **Contact Builder** | **Access**, **Contact Builder** | **View All Contacts** |
| Manage Filtered Lists | Marketing Cloud Admin | **Contact Builder** | **Access**, **Contact Builder** | **View All Contacts** |
| Manage Standard Lists | Marketing Cloud Admin | **Contact Builder** | **Access**, **Contact Builder** | **View All Contacts** |
| View Contact Data | Marketing Cloud Content Editor/Publisher | **Contact Builder** | **Access**, **Contact Builder** | **View All Contacts** |
| Create SMS Message in Journey Builder | Marketing Cloud Content Editor/Publisher | **Journey Builder** | **Message** | **Create & Edit**, **MobileConnect** | **Message** | **Create & Edit** |
| Next Keyword | Marketing Cloud Content Editor/Publisher | **MobileConnect** | **Message** | **Create & Edit**, **MobileConnect** | **Message** | **Keyword** | **Create & Edit** |
| Create Keyword from Message Template | Marketing Cloud Content Editor/Publisher | **MobileConnect** | **Message** | **Create & Edit**, **MobileConnect** | **Message** | **Create Keyword from Message Template** |