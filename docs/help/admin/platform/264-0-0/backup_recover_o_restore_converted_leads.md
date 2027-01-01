---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91c06479457c2049553087e6475d0e2328a5b081500173e3510dcc47f4aca60d
title: Restore Converted Leads for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_restore_converted_leads.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_restore_converted_leads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 197bd2fd16dbf4f9a58359eaea5f8a440c677e66aaacefb1e6a08a94e3568623
description: Revert leads to their original status, even if they were converted prematurely. Avoid unwanted accounts, contacts, and opportunities created when leads convert too early.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Restore Converted Leads for Salesforce

Revert leads to their original status, even if they were converted prematurely. Avoid unwanted accounts, contacts, and opportunities created when leads convert too early.

1. Ensure the leads are backed up prior to conversion.
2. Back up data after conversions.
3. Delete the Accounts, Contacts, and Opportunities created by the lead conversion.
4. Delete Converted Leads using the Mass Delete Option. (Filter on Converted equals True).
5. Empty the Salesforce Recycle Bin.
6. Force another Backup of your Salesforce Org.
7. Restore Lead records from the backup created prior to conversion.