---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6eff6b358a5e0203dd774e4d9c5f4d109dbe577795ae0c7237786a437913c38d
title: Export Archive Search Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_export_search_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_export_search_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff35de803397736abcf4dd2a7d6de5ece5246a4e547313f88debd7443eaf73f1
description: Set criteria to find target archived records in the Archive managed package and export the search results. You can download these search results as a CSV file.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Export Archive Search Results

Set criteria to find target archived records in the Archive managed package and export the search results. You can download these search results as a CSV file.

1. Perform a search from the Archive Search tab.
2. Click the Settings icon and select **Export Search Results**.
    
    You can export up to 2 million records.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note A success message appears, acknowledging the export request. There may be a delay before the job appears as active in Archive Activities. The length of this delay depends on the number of records being exported. The process can take up to 30 minutes to complete, depending on the number of requests in the system.
3. Download the exported file from the Activities tab.
4. To repeat or retry the download, click the link in the Activities tab.

## Download Limitations

- The file size is limited by what can be transferred within 15 minutes, typically up to 5 GB on standard internet connections.
- For files larger than 5 GB, we recommend exporting to an AWS S3 bucket.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note Only relevant for archived files.
- If a download stops due to a timeout, click **Resume** to continue the download.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note The download remains resumable for up to 15 minutes after the timeout, after which you're required to restart the download.
- The download process is limited to 15 minutes.