---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f74d80c86109701f42ce8faf8880ca7c0242ed89d84db6f72c36f17637319b7
title: Restore ServiceNow Data with Precision
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_servicenow_restore_data_with_precision.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_restore_data_with_precision.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4621a14de556726dd58e78708f4c41fcad5cebc3dcc99c79a1f319a0b440cac2
description: The Precision Repair capabilities for ServiceNow provide a visual, interactive, and end-to-end experience making it easy to identify and correct only the unwanted changes to your SaaS data.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Restore ServiceNow Data with Precision

The Precision Repair capabilities for ServiceNow provide a visual, interactive, and end-to-end experience making it easy to identify and correct only the unwanted changes to your SaaS data.

## Run a Data Compare Job in ServiceNow

1. Select a service.
2. Select the two backups that you wish to compare and run the compare job.
3. Once the job completes, navigate to the compare job in the Jobs tab.
4. Select the compare job.
5. Review the Smart Table Compare Report table.
6. Select the table to precision repair.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note Not all tables are supported for precision repair.
    
    The Compare view opens.
    
    On the Compare View summary line the table name and the two backups compared are displayed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note If you see a differentiation in the number of changed records written in your Backup History list, and after running a compare job, this is because Own does not omit the data for the records with a null byte character.
7. Click download to download a CSV zip file of records you selected. Depending on your selection, 1 CSV file of added, 1 CSV file of deleted, and 2 CSV files of changed records (old and new) will download to your local device.

## Filter Records in ServiceNow

1. In the Compare View, click the filter icon.
2. Click + Add filter.
3. Select the relevant record from the drop-down list.
4. Select one of the arguments from the drop-down list.
5. Enter the relevant data in the data field or you can copy and paste data.
    
    Alternatively, click on the three dots on the relevant field and select copy and paste the data in the field.
6. If required, Click Add OR and repeat to add more records.
7. Click Filter.
    
    The filter is applied and the icon turns blue.
8. Hover over any changed fields to view the New value and the Previous value.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note After applying a filter on the records, when you click download, a CSV zip file downloads only containing the records you selected to filter.

## Add Records to the Restore Bucket in ServiceNow

Once you have filtered all the required records, add them to the restore bucket.

1. Select the records to Restore, and click Add to Restore Bucket.
2. Navigate to the Restore Bucket tab. The Restore Bucket tab turns blue and the number of records to be restored is displayed.

## Remove Records from the Restore Bucket in ServiceNow

If you want to remove any records from the Restore Bucket, prior to completing the Precision Repair Process:

1. Navigate to the Restore Bucket tab.
2. Select the records from the bucket to remove.
3. Click Remove from Bucket.

## Restore Records with Precision in ServiceNow

1. Navigate to the Restore Bucket tab.
2. Click Preview Restore.
    
    The preview restore pop-up opens.
3. Click Preview Restore.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note If you restore only one record, continue to Step 6.
    
    The restore process begins and the job is added to the Jobs tab.
4. Once the Compare & pre-process of the data is complete, the restore process pauses, and you are presented with additional on-screen instructions. Select the I have adapted my destination environment for this job checkbox when you are ready, then click Resume Job.
    
    The confirmation message is displayed.
5. Click OK.
    
    The restore job continues with the restore process.
6. Once restore is complete, the Restore completed page is displayed. You will also receive a confirmation email that the restore job is completed. The status and progress of the job can be accessed by clicking on the hyperlink in the email.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note For all the child tables you will need to download the individual CSV, manipulate the change, upload the CSV, and then resume the job.