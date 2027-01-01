---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b56609998eecf57fdb4b1018af2eb6298e93c5f96ead4c63278f9c2e99db582
title: Archive Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_archive_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_archive_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccd848fd35a27734bfd6a211889afa1aab675c4420ad89ffde426079f1779a94
description: The Archive managed package dashboard provides a comprehensive overview of your data, file storage capacity, and other essential metrics.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Archive Dashboard

The Archive managed package dashboard provides a comprehensive overview of your data, file storage capacity, and other essential metrics.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note This content relates to Archive. For Salesforce Archive, see [Store Data Externally with Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_overview.htm&type=5&language=en_US).

## Salesforce Used Data Storage

The dashboard shows the amount of storage consumed by your records in the org using a colored percentage.

- Green: No storage risk.
- Yellow: Heading toward a storage risk.
- Red: Storage risk. Consider adding more policies or updating existing ones to manage your storage more effectively.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Objects in the Recycle Bin aren't included in the count.

The numbers on the home page are approximate and are designed for scale assessment. Discrepancies with exported data are normal. For exact counts, refer to the exported data.

## Salesforce Used File Storage

Similarly, the amount of file storage used by your records is shown as a colored percentage, using the same color-coded risk indicators.

- Green: No storage risk.
- Yellow: Heading toward a storage risk.
- Red: Storage risk. Consider adding more policies or updating existing ones to manage your storage more effectively.

## Current Data Storage Usage

This table lists the top archived objects according to their record count, and shows your current record count, giving a clear snapshot of your data usage.

## Current File Storage Usage

This table displays archived objects based on your archived data. You can sort this data by clicking the column titles, making it easy to identify the objects consuming the most storage.

## Total Archived Records Storage Timeline

This table provides a timeline of what's been archived over time. The timeline updates every two hours and reflects changes due to these events.

- Purge
- Retention
- Right to be Forgotten (RTBF)
- Unarchive

## Archived API Usage

This dashboard has been retired. Your org has a daily limit of 100,000,000 API calls per org.

## Archived Records

This graph shows the weekly count of archived records over the last six months. This graph is updated every two hours and displays Archive activities, excluding subtracted events.

## Recent Active Policies

This section displays the most recent policies in real time, keeping you informed about the latest changes and updates.

## Other Options on the Dashboard

- Export: Opens the Export Data window, enabling you to export your data.
- Field Level Security (FLS) Report: Opens the FLS Report page, where you can review FLS Reports.
- Legal Hold Requests: Opens the Legal Hold Request Report page, providing insights into legal hold requests.
- Settings: Opens the Archive Settings window, allowing you to configure various settings.
- Storage Analyzer: Opens the Smart Analyzer page, where you can create an Archive Policy from the Storage Analyzer Dashboard.
- Support and Help: Opens a dropdown menu with options to access additional support and help.

## Options on the Dashboard Footer

These options are located at the bottom of the dashboard.

- Archive Troubleshoot Video: Opens the Knowledge Base on the [Common Errors & Warnings](https://help.salesforce.com/s/articleView?id=platform.archive_o_common_errors_and_warnings_in_archive.htm&release=264.0.0&type=5 "Errors and warnings that occur when using the Archive managed package, and how to solve them."), with a Troubleshooting Archive Policy Results tutorial.
- Refresh: Refreshes the page to make sure you have the latest data.
- Status Page: Redirects you to the company's status page for maintenance and downtime notices.
- Support: Opens the Customer Support page.
- Support Policy: Opens the Customer Support Policy.

## Troubleshooting

If the dashboards don't load, first try disabling **Secure Static Resources for Lightning Components**.

If disabling this setting doesn't work, open a ticket with Salesforce Support to deactivate Secure Static Resources for Lightning Components. To learn more, see [Secure Static Resources for Lightning Components](https://help.salesforce.com/s/articleView?id=release-notes.rn_lc_secure_static_resources_update.htm&release=238&type=5&language=en_US).