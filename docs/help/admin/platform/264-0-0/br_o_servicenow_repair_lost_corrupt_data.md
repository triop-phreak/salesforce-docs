---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33f9b111eb73c900a04334d11de28f082a27ecf444fc9c000cdc6c5fdc4d1914
title: Repair Data Loss and Data Corruption in ServiceNow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_servicenow_repair_lost_corrupt_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_repair_lost_corrupt_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93e54feda9b263cb5b0a9c941badfe728a349ec274409082a4980dc0958e8d93
description: Retrieve all deleted records, child records, and attachments to maintain accurate and reliable data that minimizes downtime and meets critical compliance requirements. Correct field-level corruption to uphold data integrity and prevent cascading issues across related systems.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Repair Data Loss and Data Corruption in ServiceNow

Retrieve all deleted records, child records, and attachments to maintain accurate and reliable data that minimizes downtime and meets critical compliance requirements. Correct field-level corruption to uphold data integrity and prevent cascading issues across related systems.

## Generate a Restore Preview in ServiceNow

1. Select Restore from the menu bar.
2. From the Source drop-down select from the available services.
3. From the Type drop-down select one of the following restore tasks:
    
    - [Repair Data Loss in ServiceNow](https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_repair_lost_corrupt_data.htm&release=264.0.0&type=5)
    - [Repair Data Corruption in ServiceNow](https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_repair_lost_corrupt_data.htm&release=264.0.0&type=5)

## Repair Data Loss in ServiceNow

When data loss occurs in a production service for instance, Own recommends the following best practice:

1. Perform a Repair data loss to a sandbox or sub-prod instance.
2. Verify that the restored data is complete and correct.
3. Perform a Repair data loss to the affected production service or instance.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note You can only perform a Repair data loss on the same service. Use Seeding to perform this to a different service.
4. From the Tables drop-down select the tables whose lost data you want to restore.
5. From the Table level depth slider, select how many levels deep the data you want to restore. The default is three levels deep.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_important.png)
    
    Important A depth greater than six may increase the processing time of the restore task.
6. In the Backups section:
    1. From the Correct drop down select a backup previous to the data loss to restore from.
    2. From the Damaged drop down select a backup suspected to have incurred data loss to restore to.
7. Click Preview Restore.
    
    You are redirected to the open Jobs tab, where a comparison between the Correct backup and the Damaged backup identifies lost data.

See [Review Preview and Launch the Restore in ServiceNow](https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_repair_lost_corrupt_data.htm&release=264.0.0&type=5) for details about the following:

- The restore job's initial processing results.
- Filtering these results (identifying lost data, if any) and executing an Update Preview.
- Required administrative actions that you must perform before proceeding with the actual data restore into the recipient service.

## Repair Data Corruption in ServiceNow

You can only perform a Repair data loss on the same service. Use Seeding to perform this to a different service.

1. From the Tables drop-down select the whose corrupted field/column data you want to repair.
2. In the Backups section:
    1. From the Correct drop down select a backup previous to the data corruption to restore from.
    2. From the Damaged drop down select a backup suspected to have incurred data corruption to restore to.
3. Click Preview Restore.
    
    You are redirected to the open Jobs tab, where a comparison between the Correct backup and the Damaged backup identifies corrupt data.

See [Review Preview and Launch the Restore in ServiceNow](https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_repair_lost_corrupt_data.htm&release=264.0.0&type=5) for details about the following:

- The restore job's initial processing results.
- Filtering these results (identifying lost data, if any) and executing an Update Preview.
- Required administrative actions that you must perform before proceeding with the actual data restore into the recipient service.

## Review Preview and Launch the Restore in ServiceNow

In the open Jobs tab, once comparison processing completes, the Restore Pre-Process finished page provides you with the following:

1. The impacted tables from the selected tables, the number of records <n> identified to have lost and or corrupted data that need to be restored. The tables data is available for you to review. Click <n> to download a .csv file containing this data.
2. Click the gear to filter the record data to be restored.
    
    - Restore using the automatically generated .csv file containing the unfiltered identified record data: This is the default.
    - Filter using an edited .csv file:
        - Click CSV to download the unfiltered .csv file containing the unfiltered identified record data.
        - Edit and save the .csv content locally.
        - Click Choose file to upload a .csv file containing filtered (edited) record data.
        - Click Update Preview to generate the updated results.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_warning.png)
    
    Warning When editing the identified record data, you can delete records and or modify values. You cannot add records. When deleting records, make sure to delete the entire row that you do not want to restore, rather than simply clearing the values from the cells. Save the edited file in .csv format and UTF-8 encoding.
3. In the dialog, click Save to keep option modifications.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note Restore ignores missing values in the .csv file.
4. The required administrative actions that you must first perform in order to start the actual data restore. Click information for instructions.
5. Select the checkbox I have adapted my destination environment for this job.
6. Click Start Restore.
    
    The confirmation message displays.
7. Click OK.
    
    The restore begins.

When the restore job completes, the Jobs tab > Restore completed page of the restore job (Job ID #<nnnnn>) displays. The page provides you with a summary of the restore and the following links:

- Download combined logs (CSV file)
- Download all logs (ZIP file)
- Review bulk update logs
- Show previous steps - an ordered list of the job's processing steps and the required administrative actions

An email confirmation of the job's completion is sent. To monitor the job's status click the link in the email.