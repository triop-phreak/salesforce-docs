---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dafa898c56925ffbf6ce83c62d08c93f8b47247bfae108fb3d84aec3903c1131
title: Update Archive Security Control for Hyperforce Customers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_update_archive_security_hyperforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_update_archive_security_hyperforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6faa396f4c042ec8a5c9809b951a15844789408f2a7259f24f62f424d9519d0c
description: When your Salesforce org migrates from Salesforce-managed first-party data centers to Hyperforce, which runs on public cloud providers, the Archive managed package no longer supports IP allowlisting. To stay connected after migration, turn on Archive Use MTLS Settings.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Update Archive Security Control for Hyperforce Customers

When your Salesforce org migrates from Salesforce-managed first-party data centers to Hyperforce, which runs on public cloud providers, the Archive managed package no longer supports IP allowlisting. To stay connected after migration, turn on **Archive Use MTLS Settings**.

Upgrade to the latest Archive managed package so that it uses a valid certificate. Complete these steps before your org migrates to Hyperforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note This content relates to Archive. For Salesforce Archive, see [Store Data Externally with Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_overview.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Your users see the error: Salesforce has migrated your org to Hyperforce.

1. Go to Setup.
2. In the Quick Find box, enter Custom Metadata Types.
3. Select **ArchiveSetting**.
4. Scroll to Page Layout, and then select **Edit**.
5. Drag the **Active** field to the layout.
6. Save your changes.
7. Go back to **ArchiveSetting**, and then select **Manage ArchiveSettings**.
8. Next to **Archive Use MTLS Settings**, select **Edit**.
9. Select **Active**.
10. Save your changes.