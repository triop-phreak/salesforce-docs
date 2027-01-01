---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f43cd1d1c9648ccf05062b7c9ca8f1dfe2ce8645bac247f9b6b0bf595ad57c0
title: Track Access and Role Changes for Salesforce Spiff Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_spiff_user_access_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_spiff_user_access_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3631a2103c81b4632baf413b4a6cf3fd962a9001121fe5d9cd46267082558b0e
description: Track when a user lost access to Salesforce Spiff and when that user's role last changed. The Users table and the user CSV file now show Access Revoked Date and Last Role Change Date. Previously, the CSV file didn't include the date that access ended. Access Revoked Date is the earlier of the deactivated date and the soft-deleted date.
products:
  - Cross Cloud
release: "264"
---
# Track Access and Role Changes for Salesforce Spiff Users

Track when a user lost access to Salesforce Spiff and when that user's role last changed. The Users table and the user CSV file now show Access Revoked Date and Last Role Change Date. Previously, the CSV file didn't include the date that access ended. Access Revoked Date is the earlier of the deactivated date and the soft-deleted date.

**Where:** This change applies to the Salesforce Spiff mobile app.

**How:** From the Admin menu, select **Users**. To include archived users in the Users table, filter by User status, and then select **Archived**. Download the CSV file. The file includes Access Revoked Date and Last Role Change Date.