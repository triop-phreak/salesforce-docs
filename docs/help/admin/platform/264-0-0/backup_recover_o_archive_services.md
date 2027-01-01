---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c222fde592dc1551736dd1054c5105631396efa52850ae369acf8cf8b8091eb7
title: Archive a Service in Backup & Recover for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_archive_services.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_archive_services.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d73478b32b7be66d6e9e48e2316920b0b17d63d96d2c9890e27e10701973ffb2
description: Preserve backup data after you migrate, decommission, or duplicate a Salesforce production or sandbox backup service instance. Archiving the service stops it from backing up new data. Access archived data for future restoration or data seeding.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Archive a Service in Backup & Recover for Salesforce

Preserve backup data after you migrate, decommission, or duplicate a Salesforce production or sandbox backup service instance. Archiving the service stops it from backing up new data. Access archived data for future restoration or data seeding.

You can archive data services, metadata services, production backup services, and sandbox backup services.

1. Select the service that you want to archive.
2. On the **Options** tab, select the **General** tab.
3. Click the three dots and select **Pause or Archive Service**.
    
    If the option isn't available, contact your business unit’s Admin or Master Admin (as required) to turn on self-serve archiving.
4. Select **Archive Indefinitely**.
5. Click **Archive**.
    
    After the service is archived, you get a confirmation message.
    
    Archiving a backup service generates an event (which appears in the Auditing tab of the Account Settings page) and sends an email. Unarchiving a backup service generates an event, but doesn't send an email.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_warning.png)
    
    Warning After you archive a production or sandbox service, daily automatic backups don't run for that service.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_important.png)
    
    Important Although daily automatic backups don't run for the archived service, the data in the archived service is retained. You can restore the data from the archived service.

#### See Also

- [Delete a Salesforce Sandbox Service](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_delete_services.htm&release=264.0.0&type=5 "Free up resources and storage space after a sandbox service is outdated or refreshed. Deleting a sandbox service permanently removes all backup data associated with it.")
- [Pause a Salesforce Service](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_pause_services.htm&release=264.0.0&type=5 "Limit access to your data during proof of concept or testing periods. By pausing instead of archiving, you can specify when to resume backups and avoid losing backup coverage.")