---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07bf39cca5cf4707ca5928d62838e85f2a64171b9084d14bd97503af30b03d0a
title: Abort a Running ServiceNow Backup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_servicenow_abort_backup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_abort_backup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f63f084e5d35dad0d9e818ae39a979b75a28af010a8664dc5b3ef998853d2bad
description: Stop a running backup in ServiceNow to fix an error in production data, modify default backup options, or if the backup process slows down other critical jobs.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Abort a Running ServiceNow Backup

Stop a running backup in ServiceNow to fix an error in production data, modify default backup options, or if the backup process slows down other critical jobs.

1. When a backup is running on a service (scheduled backup or on demand backup), the Abort Backup button appears top left in all menu tabs. Click the Abort Backup button.
    
    A confirmation dialog box will appear, prompting confirmation.
2. In the Reason drop down list, select a reason to abort the backup. Choosing a reason is mandatory. There are three common options in the Reason drop down list:
    
    - Planned production changes
    - Configuration changes to backup options
    - Prioritization of other activities
    - Other
        
        If you choose Other, you must add a comment in the Comment text box. This comment will appear in the Auditing log (any reason selected from the list will appear in the Auditing log). To view the Auditing log, navigate to Account Settings | Auditing tab.
3. Click Abort.
    
    - A confirmation dialogue appears at the bottom of the screen. All the menu tabs for this service show the backup has been aborted.
    - The Dashboard tab shows the backup has been aborted and isn’t available (empty circle icon), while the status of the service is Warning.
    - In the Backup History tab, you can view a list of the backups performed recently. The aborted backup will have a red label (“Aborted”).
    - An email will be sent to all the users of this account, informing them that a backup has been manually aborted.

If you aborted a backup, then later on that day you will need to perform an on demand backup. This is required in order to capture any changes made that may have been missed due to the aborted backup.