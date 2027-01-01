---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a189fa2a76f7a1b54a5d996077f56f5c508fe8d34142fcf3760b2720fb6d62c7
title: Compare Salesforce Backups to Identify Record Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_compare_backups.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_compare_backups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 837efec6f2533933a7ff17893354bb263e2789136a0cee52b96a5cd94cb6be89
description: Identify record changes between two Salesforce backups by comparing them. You can analyze an entire org or focus on specific objects and their related objects. Quickly spot additions, modifications, and deletions to ensure data accuracy and integrity.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Compare Salesforce Backups to Identify Record Changes

Identify record changes between two Salesforce backups by comparing them. You can analyze an entire org or focus on specific objects and their related objects. Quickly spot additions, modifications, and deletions to ensure data accuracy and integrity.

There are four methods for initiating a Compare job:

- From the Compare tab. This method is described in detail later in the section To Compare Two Data Backups.
- From the Backup History tab - using the Compare button. This method is for initiating a Compare job with the same Service on all objects/tables.
- From the Backup History tab - using the Object Changed/ Table Changed icon ![Shows when an object or table has changed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/backup_recover_object_table_changed.png) in a specific object/table listing. This method is for quickly initiating a Compare job for a specific object/table.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note Comparing fields for specific objects is only available for Data backup services. Clicking the value in this column in Metadata backup services will download the updated record.
- From the main Services screen - using a specific service’s Jobs menu. This method is for initiating a Compare job with the same Service, directly from the Services screen.

## Compare Two Data/Metadata Backups

1. Navigate to the Compare tab.
2. The Compare screen appears. From the Service list, select the service you wish to compare. You can either compare with the same service, or compare with a different service. You can compare either data services or compare metadata services. Scroll down the list of services, or type in the first few letters in the Search for service field.
3. Select the objects you wish to include in the comparison. You can choose either All Objects/All Tables, or choose specific objects/tables to include in the comparison (choosing All Objects may significantly slow down the Compare job). For metadata Compare jobs, all objects/tables will be compared by default.
4. Select the two specific Backups that you wish to compare.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note The Compare job compares the objects in the two specific backups that were selected. It does not compare all the backups during the entire range of dates.
5. Click Compare.
    
    The job begins and the Compare Job tab appears, where the progress bar is displayed until the Compare job has been completed. When the Compare job has been completed, the Compare Report is displayed
6. By clicking on the object/table name, you can view the full drill down.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note The drill-down isn't available for objects/tables with more than four million records. If the Compare result for an object/table exceeds this limit, a message is displayed.
7. When the Compare job is completed, you can do the following:
    
    - Click on the Download icon to download a CSV file listing the deletions, additions or changes to the object or table.
    - Perform a Restore job directly from the Compare job results table, by clicking the Restore icon next to the number of records.
    - Click on the object/table name to enter the Compare View screen, where you can repair corrupted objects or tables by restoring selected records. For more details, based on your ecosystem, see the articles: Restoring Salesforce Data with Precision, Restoring Dynamics Data with Precision, and Restoring ServiceNow Data with Precision.

## Export Changed Metadata Records

Comparing fields for specific objects is only available for Data backup services. Instead, the updated record can be exported.

1. Navigate to the Backup History tab of the Metadata service.
2. Click the Changed value for the record.
    
    An export of the updated record will begin.

## Identify Abnormal Behavior

Backup has a powerful graphing system that shows events of every data and metadata object or table in your Salesforce environment.

This graph delivers a comprehensive view into changes in your data and metadata, letting you derive immediate insights and respond if necessary. You can also drill down into any specific backup to isolate specific objects and see specific added, changed, or removed records. This transparency allows administrators and database managers to easily spot abnormal, and potentially malicious or accidental behavior.

The visual data reports are available on the Dashboard of each Backup service.

To view statistical data on items that have been added, changed, or removed:

1. Click the Added, Changed, Removed, or Total metrics below the chart to filter which data sets you want to see.
2. Select any object from the top-left drop-down menu.
3. Select a time frame from the top-right menu, or select a default range of one week, one month, two months, or all backups.
4. Click and drag your mouse over the mini graph below the main graph to zoom into a specific region of the timeline.