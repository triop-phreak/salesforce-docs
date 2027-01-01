---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4578fc2f5491ee48198cd8db4654d8c0cdf79e0d2fd87380ef3737e5e8eb2147
title: Backup and Recover Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_bar.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_bar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da9ba5b6fcf21dfb00621ce9f3c7f34fcab23fc0121e9d515673700f5b787117
description: Find and recover backup data with more control. Search backup history for specific records, download metadata for use with your deployment tools, and reload child objects that fail when previewing a restore. These updates help you locate the data you need and address incomplete results without restarting your work.
products:
  - Cross Cloud
release: "264"
---
# Backup and Recover Next

Find and recover backup data with more control. Search backup history for specific records, download metadata for use with your deployment tools, and reload child objects that fail when previewing a restore. These updates help you locate the data you need and address incomplete results without restarting your work.

- **[Find Specific Records Across Your Backup History](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_bar_search.htm&release=264.0.0&type=5)**  
    Search backup data for records that contain a keyword or a phrase. Narrow your search by object, backup date range, or field condition. Each result identifies a version of the record and shows the backup dates when that version was found, so you can locate relevant data.
- **[Reload Failed Child Objects Before Running a Restore](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_bar_reload_objects.htm&release=264.0.0&type=5)**  
    When you run a restore that includes child objects, some objects can fail to load. Reload failed child objects without restarting the restore activity, and include them before you run the restore. Previously, objects that failed to load were excluded from the restore.
- **[Protect Customer Data Throughout Your Backup History with Data Privacy Requests](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_bar_data_privacy.htm&release=264.0.0&type=5)**  
    Anonymize or correct personally identifiable information across every backed-up instance of a customer record in Backup & Recover Next. Create a single request for a record instead of finding and changing each historical instance separately. Apply your company’s privacy policies consistently to backed-up data while supporting right-to-be-forgotten and right-to-rectification requests.
- **[Identify Backups Faster with Labels](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_bar_labels.htm&release=264.0.0&type=5)**  
    Give a backup a descriptive label so you can find it in the Backup list and pick it when you search or compare backups. Before, you could identify a backup only by its date and time. Now you can name backups when you create them or add a label later, including backups you created before this release.
- **[Monitor Backup Operations and Settings with AI](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_bar_headless.htm&release=264.0.0&type=5)**  
    Connect your AI workflows to Backup & Recover. Use natural language commands to monitor backup history, configure settings, run or cancel backups on demand, and track activities through audit events.
- **[Back Up and Recover Data in EMEA and APAC](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_bar_emea_apac.htm&release=264.0.0&type=5)**  
    Backup & Recover Next is now available globally with the addition of the EMEA and APAC regions. These regions give you more geographic options to store your backup data and meet regulatory requirements.
- **[Encrypt Existing Backups with Your Tenant-Specific Key](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_bar_key_reencryption.htm&release=264.0.0&type=5)**  
    Turn on Shield Platform Encryption for Backup & Recover Next at any time, including after you've already run backups. When you enable a key, Salesforce encrypts your existing backups with it.
- **[Download Records Found in Backup Searches](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_bar_download_search.htm&release=264.0.0&type=5)**  
    Download the records that contain your search term, whether it's one record or all of them at once. When you download all found records, include only the latest version of each, or every version across your search range. You get each record exactly as it's stored in your backups, so you can skip the manual reconstruction when you need audit evidence or legal discovery records.