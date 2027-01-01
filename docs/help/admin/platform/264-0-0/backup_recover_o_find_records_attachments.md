---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 249a6c7b21c201626bd962e8dda64a4ee7407052cefc1522408b6190e460d237
title: Search for Records and Attachments in Salesforce Backups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_find_records_attachments.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_find_records_attachments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e60aff9c9e8cd53be9b7411633c54c40b86a4e7196a42aa0b4235c0ee2592c51
description: Search your Salesforce backup history and easily retrieve any record or attachment by using Find. Find helps you comply with regulations and initiate a restore job from the results found.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Search for Records and Attachments in Salesforce Backups

Search your Salesforce backup history and easily retrieve any record or attachment by using Find. Find helps you comply with regulations and initiate a restore job from the results found.

## Search for Records in Backups

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note If you open Find from the services page, Find prepopulates the Service from the selected service.

1. Open Find.
2. Enter the search term.
3. From the Type dropdown list, select Records.
4. From the Service dropdown list, select the backup service to search in.
    
    Find splits the backup services into:
    
    - Active:
        - Services where the last backup attempt succeeded.
        - Services where the last backup attempt succeeded, but some records or attachments failed to back up.
    - Inactive:
        - Services where the last backup attempt failed.
        - Services that are archived.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note Services can have a backup in progress. Find can't show the results of recent changes from the last backup until the backup completes.
5. (Optional) Select specific objects to search in.
    1. Select objects from the dropdown list.
        
        If you search for a single object with one of its child file objects, you can add the object and the related file object. If you turn on the finding and downloading of all related files, the results page also shows the child file object for download.
    2. Recommended: Click the filter icon to narrow the search by building a filter.
        
        The filter results in a more specific search, which leads to a shorter job completion time.
    3. Select from the dropdown list.
        
        Your chosen specific objects populate the dropdown list.
    4. Click Filter.
    5. Select a Field from the dropdown list.
    6. Select an Operator from the dropdown list.
    7. Select a Value from the dropdown list.
    8. Filter by conditional logic operators.
        
        Conditional logic operators filter by only returning data that meet specific criteria, resulting in a more focused and relevant outcome. Logic operators available are:
        
        - AND: At the end of the line click +.
        - OR: On the next line click Add OR.
        
        You can repeat using them until you have finished building the filter.
    9. Save the completed filter.
        
        A filter icon indicates a filtered, selected, specific object.
        
        A filter icon with a green dot indicates an active filter.
        
        Find shows a summary of the specific objects and active filters underneath.
6. (Optional) Select All objects to search across all objects.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_warning.png)
    
    Warning Select All objects if you don't know which objects to search. However, this selection slows down the search due to the large volume of data.
7. Select the Backups to search in:
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_tip.png)
    
    Tip Specify the exact backup or range to reduce the search time. Select the backups according to your use case and the required time to respond.
    
    - Single Backup: Searches within a single backup. Yields the fastest results.
    - Backup Range: Searches all backups in the selected range.
    - All Backups: Searches the entire backup history.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_warning.png)
    
    Warning All Backup significantly increases the job time as it searches your entire backup history.
8. Search in History, Feed, and Share tables to identify damage by finding previous values and tracking who or what changed the record. This option slows down the search.
9. Click Find to initiate the Find job according to your set parameters.
    
    Find limits each search:
    
    - Up to 1,000 results per object. When an object reaches 1,000 results, Find moves to the next object.
        
        More matching records can exist in that object than the results show.
    - Up to 10,000 results total. When a search reaches 10,000 results, Find stops.
        
        More matching records can exist in the current object or in objects Find hasn't reached.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note Salesforce retains jobs for 30 days after they complete, then deletes them.
    
    Find redirects you to the Jobs page, where you can access information about your running and completed jobs.
10. From the completed Find job, click the three dots to the right of any row and select the action for that record.
    
    - Preview Restore: This action starts a Restore job for that record and places it in a pause state. This selection allows you to review the data before it's written to your Salesforce org.
    - Forget Record: Allows you to comply with GDPR Forget Record requests within your backed-up data.
    - Rectify Record: Allows you to comply with GDPR Rectify Record requests within your backed-up data.

## Search for Attachments in Backups

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Find in Attachments searches for files in your entire backup history.

1. Open Find.
2. Enter the Search term.
3. From the Type dropdown list, select Attachments.
4. From the Service dropdown list, select the backup service to search in.
    
    Find splits the backup services into:
    
    - Active:
        - Services where the last backup attempt succeeded.
        - Services where the last backup attempt succeeded, but some records or attachments failed to back up.
    - Inactive:
        - Services where the last backup attempt failed.
        - Services that are archived.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note Services can have a backup in progress. Find can't show the results of recent changes from the last backup until the backup completes.
5. Click Find to initiate the Find job according to your set parameters.
    
    Find redirects you to the Jobs page, where you can access information about your running and completed jobs.

## Download Find Results

You can download the Find job results from the results page.

1. Click Download from the top right of the results page. Select the download from:
    
    - All latest: The latest backup of each result.
    - All versions: All versions of each result.
2. Extract the downloaded file. The folder includes all the files. Contained inside are folders for each object, containing a folder for each record.