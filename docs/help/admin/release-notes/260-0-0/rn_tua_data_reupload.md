---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff9188d5b4137a9d10816dca994018ea05a1edd16f1415031f263593b61b4f59
title: Refresh Tableau Next Data with Excel and CSV File Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_tua_data_reupload.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_data_reupload.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92ddc80d9d3af1599ee925880e3d3bafd30635ff9eeddaeca4d54a144031778e
description: Maintain a single source of truth by replacing existing data with updated Excel and CSV files. Use the same upload interface to support Excel files up to 10 MB and CSV files up to 100 MB. This process preserves your established data structures while enabling you to work with the latest records available.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Refresh Tableau Next Data with Excel and CSV File Updates

Maintain a single source of truth by replacing existing data with updated Excel and CSV files. Use the same upload interface to support Excel files up to 10 MB and CSV files up to 100 MB. This process preserves your established data structures while enabling you to work with the latest records available.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** To refresh your data, open the Data Lake Object for the selected table and click **Replace Data…** then **Upload File**. Review the data preview and confirm that the formatting is correct before finalizing the update to your existing data object. Tableau Next determines whether to use synchronous or asynchronous processing based on the file size and the number of columns.

![Replacing a data file with an updated version.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_tua_data_reupload_2.png)

#### See Also

- [_Salesforce Help_: Update Data Lake Objects with Excel and CSV File Refreshes](https://help.salesforce.com/s/articleView?id=analytics.tua_data_refresh.htm&language=en_US)