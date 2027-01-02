---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e922290a06e68d6873dbb9c175ae933c1fe6a345e96d03920bbe99cf679b646
title: Perform Mass Updates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/data-loader-impl/guides/data-loader/performing-mass-updates.md
canonical_url: https://developer.salesforce.com/docs/platform/data-loader-impl/guide/performing-mass-updates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c98551e1aa8cc5e3f608c8815e61cbe974f46ff2437aba6104896527e5f05885
products:
  - Salesforce Platform
---

# Perform Mass Updates

Use data Loader to update a large number of records at one time.

1.  Obtain your data by performing an export of the objects you wish to update, or by running a report. Make sure your report includes the record ID.

2.  As a backup measure, save an extra copy of the generated CSV file.

3.  Open your working file in a CSV editor such as Excel, and update your data.

4.  Launch Data Loader, then click Update. Note that matching is done according to record ID.

5.  After the operation, review your success and error log files.

6.  If you made a mistake, use the backup file to update the records to their previous values.


