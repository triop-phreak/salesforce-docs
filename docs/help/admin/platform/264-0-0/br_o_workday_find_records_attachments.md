---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c59744cebc9fb76ab204ca0602512ff9e203acdba48dfe138beb6782aaf5493
title: Search for Records and Attachments in Backups for Workday
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_workday_find_records_attachments.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_workday_find_records_attachments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1971900b99f147f4d70cce0fe9616d159f5210d59a65e7c1ab89f7de83ed75b
description: Use the Find tool to search for records and attachments. Any records that match the search criteria are subsequently displayed. If different versions of the same record appear across multiple backup snapshots, you can view and export the different versions to see the changes.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Search for Records and Attachments in Backups for Workday

Use the Find tool to search for records and attachments. Any records that match the search criteria are subsequently displayed. If different versions of the same record appear across multiple backup snapshots, you can view and export the different versions to see the changes.

## Search for Records in Backups for Workday

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note If you open Find from the services screen the Service is prepopulated from the selected service.

1. Open Find.
2. Enter the Search term.
3. From the Type dropdown list, select Records.
4. From the Service dropdown list, select the backup service to search in.
    
    The backup services are split into:
    
    - Active:
        - Services where the last backup attempt succeeded.
        - Services where the last backup attempt succeeded, but some records or attachments failed to back up.
    - Inactive:
        - Services where the last backup attempt failed.
        - Services that are archived.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note Services can have a backup in progress. The results of recent changes from the last backup are not available for Find until the backup is completed.
5. Select Reports to search in.
    1. Select reports from the dropdown list.
    2. Recommended: Click the filter icon to further narrow the search by building a filter. This results in a more specific search which leads to a significantly shorter job completion time.
    3. Select from the dropdown list. The dropdown list is populated from your chosen reports.
    4. Click on Filter.
    5. Select a Field from the dropdown list.
    6. Select an Operator from the dropdown list.
    7. Select a Value from the dropdown list.
    8. Conditional logic operators filter by only returning data that meet specific criteria, resulting in a more focused and relevant outcome. The following logic operators are available:
        
        - AND: At the end of the line click.
        - OR: On the next line click.
        
        Repeat until you have finished building the filter.
    9. Save the completed filter.
        
        A filter icon with green dot indicates an active filter.
        
        A filtered, selected, Specific reports is flagged with the filter icon.
        
        A summary of the Specific reports. and active filters is displayed underneath.
6. ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_warning.png)
    
    Warning Choose All reports If you do not know which reports to search. However, this will slow down the search due to the large volume of data.
    
    (Optional) Select All reports to search across all reports.
7. Select the Backups to search in:
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_tip.png)
    
    Tip We recommend specifying the exact backup or range to reduce the search time. Choose according to your use case and the required time to respond.
    
    - Single Backup: Searches within a single backup. Yields the fastest results.
    - Backup Range: Searches all backups in the selected range.
    - All Backups: Searches the entire backup history.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_warning.png)
    
    Warning All Backups will significantly increase the job time and can take many hours to complete as your entire history of backups is searched.
8. To assess for damage by finding a value that may have existed on the record that is being tracked, and to work out who or what made that change, check Search in History, Feed and Share tables. This will slow down the search.
9. Click Find to initiate the Find job according to your set parameters. You are redirected to the Jobs page, where you can access the information about your running and completed jobs.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note Jobs are retained for 30 days following their completion, before they are deleted.
10. From the completed Find Job, click the three dots to the right of any row and take the following actions on that record.
    
    - Preview Restore: This starts a Restore job for that record and places it in a pause state, allowing you to review the data before it is written to your Salesforce org.
    - Forget Record: Allows you to comply with GDPR Forget Record requests within your backed-up data.
    - Rectify Record: Allows you to comply with GDPR Rectify Record requests within your backed-up data.

## Search for Attachments in Backups for Workday

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Find in Attachments searches for files in your entire backup history.

1. Open Find.
2. Enter the Search term.
3. From the Type dropdown list, select Attachments.
4. From the Service dropdown list, select the backup service to search in.
    
    The backup services are split into:
    
    - Active:
        - Services where the last backup attempt succeeded.
        - Services where the last backup attempt succeeded, but some records or attachments failed to back up.
    - Inactive:
        - Services where the last backup attempt failed.
        - Services that are archived.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note Services can have a backup in progress. The results of recent changes from the last backup are not available for Find until the backup is completed.
5. Click Find to initiate the Find job according to your set parameters.
    
    You are redirected to the Jobs page, where you can access the information about your running and completed jobs.