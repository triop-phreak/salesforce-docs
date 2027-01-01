---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd01a4134f5d0e712f5d8fe091e1864cd4ac83cf5647fa761edaaf23a949fb1f
title: Delete a Salesforce Sandbox Service in Backup & Recover for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_delete_services.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_delete_services.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a58fb97968216fc339b17c2bab9cc9c7b5ea44f021444e297905947113d2a049
description: Free up resources and storage space after a sandbox service is outdated or refreshed. Deleting a sandbox service permanently removes all backup data associated with it.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Delete a Salesforce Sandbox Service in Backup & Recover for Salesforce

Free up resources and storage space after a sandbox service is outdated or refreshed. Deleting a sandbox service permanently removes all backup data associated with it.

You can delete sandbox data and metadata services.

1. On the Services page, select the sandbox service that you want to delete.
2. Under the **Options** tab, select the **General** tab.
3. Click **Delete Service**.
4. Click **Remove** to delete the sandbox service.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_warning.png)
    
    Warning After you delete a sandbox service, all the data for this service is permanently deleted.
    
    After the service is deleted, you get a confirmation message.

#### See Also

- [Archive a Salesforce Service](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_archive_services.htm&release=264.0.0&type=5 "Preserve backup data after you migrate, decommission, or duplicate a Salesforce production or sandbox backup service instance. Archiving the service stops it from backing up new data. Access archived data for future restoration or data seeding.")
- [Pause a Salesforce Service](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_pause_services.htm&release=264.0.0&type=5 "Limit access to your data during proof of concept or testing periods. By pausing instead of archiving, you can specify when to resume backups and avoid losing backup coverage.")