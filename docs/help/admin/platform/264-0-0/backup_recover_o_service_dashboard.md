---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f101b2464c7d42dfab96fc3619ce8b293fe3d3080758528f045723da08c22f6e
title: Backup Service Dashboard in Backup & Recover for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_service_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_service_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b108498880c45d5f6bcc45683debc8452e28876ce7e436a508e88a83fcc20a17
description: The Backup Service Dashboard for Salesforce provides a compreshensive overview of a service. See how many records and files are backed up, find out which recent backups had issues, and visualize changes in objects over time.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Backup Service Dashboard in Backup & Recover for Salesforce

The Backup Service Dashboard for Salesforce provides a compreshensive overview of a service. See how many records and files are backed up, find out which recent backups had issues, and visualize changes in objects over time.

- As data and file backups are performed separately, the summary of the backup shows:
    - Records: The number of records backed up and the size in MB.
    - Files: The accumulated number of files backed up out of the total, due to daily API limit restrictions.
- Actions
    - Last Backup: Show This Backup displays the details of the last backup.
    - Recent Backups: Checkmarks next to each backup reveal the details of that backup.
- Statistics
    - Objects/tables are available from the top left drop-down menu.
    - Date Range: Custom date ranges are available using the date picker menu, or select a default time frame.
    - Filter Display: Added, Changed, Removed, or Total metrics are available from the top-right of the chart.
    - Time frame: The mini graph below the main graph lets you zoom into a specific time frame in the time line.