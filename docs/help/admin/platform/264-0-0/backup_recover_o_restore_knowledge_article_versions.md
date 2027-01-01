---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae038cd939c325969041939d92c66b8bf402d1091ab1b264be6b5cc587b6abdc
title: Restore Salesforce Knowledge Article Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_restore_knowledge_article_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_restore_knowledge_article_versions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5177fc1006b5f3703a8292441a4f98eadf5d935431787b4302e2c2cf4b896fdc
description: Recover lost data when you restore deleted or corrupted knowledge articles. Find discrepancies by comparing article versions and then restoring specific articles to help maintain continuity and knowledge integrity within your organization.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Restore Salesforce Knowledge Article Versions

Recover lost data when you restore deleted or corrupted knowledge articles. Find discrepancies by comparing article versions and then restoring specific articles to help maintain continuity and knowledge integrity within your organization.

1. In the service where the knowledge article has been backed up, go to the Backup History tab, and select the last successful backup. The table of backed up Salesforce objects appears.
2. Find the record for Knowledge kavs objects, and review the number of records that were backed up, and compare this with the number of Knowledge kavs from the previous backup.
3. Perform a Compare job.
4. As with any Compare job, select the Service, the Object, and the 2 backup dates to compare backups.
5. Click Compare.
    
    The Salesforce Object Compare job begins. The output displays the Smart Object Compare Report. In the output report table, you can see how many knowledge\_kav objects have been removed, changed, or added, between the 2 backups that were compared.
6. Click on the Knowledge\_kav link in the Object column, to see details about the discrepancies between the two backups that pertain to Knowledge\_kav objects.
    
    The Compare Object Differences screen appears, displaying a table with details on the knowledge\_kav objects that were deleted (pink background), added (green background), and changed (yellow background).
7. To restore a knowledge\_kav object that has been corrupted (either deleted or changed), you can check the checkbox for the specific knowledge\_kav object, or you can go back to the previous screen Smart Object Compare Report, select the object, and click the Restore icon.
8. A confirmation message appears, prompting you to preview the knowledge\_kav object version, before you commit to restoring the previous draft version.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note When restoring a draft version, the existing draft version (of the same language) is overwritten.
9. Click Preview Restore.
    
    The pre-process of the Restore job will begin. This may take some time. The Restore job progress screen appears, with a progress bar.
10. The Restore job progress screen also provides you with a checklist of items that must be done, in order to adapt your destination environment for this job. Perform the tasks outlined in this screen.
11. Check the checkbox I have adapted my destination environment for this job, and then click Resume Job.
    
    The object Restore job will begin. This may take some time. When the Restore job is finished, the Restore Completed page appears.
    
    The Restore completed screen, displays a summary, and enables you to download CSV and ZIP files of the Bulk API operation log of the restore job.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note Only knowledge\_kav objects are supported (restorable). If you attempt to restore knowledge objects that are not supported, the attempt will fail, and a message appears notifying the reason for the restore failure.