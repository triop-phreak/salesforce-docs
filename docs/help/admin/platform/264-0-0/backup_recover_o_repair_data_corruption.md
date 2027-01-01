---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ed239f666652b4bbf2bba8db4372dc63aca350f76c21acfd362e1011c709362
title: Repair Field-Level Data Corruption in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_repair_data_corruption.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_repair_data_corruption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 253d54e8821b1865ae78e3e3690eeee706c09d90a50f950e89954a0f9b5b22a5
description: Maintain the integrity and accuracy of your data by repairing field-level corruption. Restoring data fields to their correct state prevents potential cascading effects on related processes or systems, keeping your organization’s data consistent and trustworthy.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Repair Field-Level Data Corruption in Salesforce

Maintain the integrity and accuracy of your data by repairing field-level corruption. Restoring data fields to their correct state prevents potential cascading effects on related processes or systems, keeping your organization’s data consistent and trustworthy.

1. You restore the selected, source service’s data to itself (source service <AbC>).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note Use Own’s Seeding and Anonymize applications to repair corrupted data to a different service.
2. Click in the Objects/Tables field and select from the drop-down menu the specific objects/tables whose corrupted field/column data you want repaired.
3. In the Backups field:
    1. From the CORRECT field drop-down menu, select a backup of source service <AbC> that was produced prior to the date of the data corruption and that you know to contain the correct and complete data.
    2. From the DAMAGED field drop-down menu, select the backup of source service <AbC> that was produced on or after the date of the data corruption and that you know/speculate experienced data loss.
4. Click Preview Restore.
    
    The application launches a restore job in which it performs a comparison between the CORRECT backup of source service <AbC> and the DAMAGED backup of source service <AbC> to identify corrupted data. During comparison processing, the UI transfers the user to the Jobs tab > Restore Pre-Process finished page of the restore job (Job ID #<nnnnn>) and presents the job’s initial processing results.

Refer to Own's Restoring Records documentation, per provider, for details about the following:

- The initial processing results
- Modifying the restore job’s input parameters and re-running the Preview Restore
- Required actions that the user must perform in order to continue with the execution of the actual data restore into source service <AbC>.