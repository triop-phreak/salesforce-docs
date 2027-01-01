---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea3d53b42212154445b211d75c7531451f1b77991d72738c252d6a3ee42835bc
title: How to Search within Salesforce Backups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_find_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_find_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 010c0f986f0896ae945fca9302f3ffdadbbb12f09638a0915aa32c5d6efeb6a3
description: Find provides advanced full-text search within your backup snapshots, so you can quickly locate specific information. Search across all fields, standard and custom objects, Chatter feeds, and even within attachments like PDFs and Word documents. See all records matching your criteria, and compare versions across snapshots to track changes over time.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# How to Search within Salesforce Backups

Find provides advanced full-text search within your backup snapshots, so you can quickly locate specific information. Search across all fields, standard and custom objects, Chatter feeds, and even within attachments like PDFs and Word documents. See all records matching your criteria, and compare versions across snapshots to track changes over time.

- When searching for attachments with “-“ or “,” in the file name, the download fails due to a Chrome issue.
    - Expected behavior: After running a "Find in attachments" job, you download the files at the end of the run.
    - Actual behavior: When using Chrome, the file is found but can't be downloaded.
    - Solution: Download the file using a different browser.

## Initiating a Find

Initiate a Find from either:

- The Find tab.

Or

- The main services screen:
    
    - In the Cards View
    - In the List View
    
    In the Cards View
    
    On the selected card go to the top right hand corner and select the three dots. Select the Find option.
    
    In the List View
    
    On the selected row go to the right hand side and select the three dots. Select the Find option.

- **[Search for Records and Attachments in Salesforce Backups](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_find_records_attachments.htm&release=264.0.0&type=5)**  
    Search your Salesforce backup history and easily retrieve any record or attachment by using Find. Find helps you comply with regulations and initiate a restore job from the results found.
- **[Examples of Searching within Salesforce Backups](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_find_examples.htm&release=264.0.0&type=5)**  
    Review examples of specific searches that help you locate data within your backup services.