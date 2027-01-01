---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 415e9f4daf9b43e3e23d6fdd1878671f927ea3f24f85e0d4ce6458447bc5f9eb
title: Export Archive Data to a CSV File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_export_from_archive_csv_to_download.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_export_from_archive_csv_to_download.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 508c623ab7be42e7aba29b6e902b3ec2671968030dfad47963354808d30118ad
description: Export archived records from the Archive app to a CSV file that you download. Export all objects or only the objects that you select.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Export Archive Data to a CSV File

Export archived records from the Archive app to a CSV file that you download. Export all objects or only the objects that you select.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note You can export up to 2,000,000 records. Exports to a CSV file don't include files or attachments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Exports to a CSV file or an S3 bucket don't apply record sharing. Users with the Archive Enable Export permission, which is in the Archive Admin permission set, can export every record that matches the export settings. Treat this permission as you would Modify All and give it only to a small group of Archive admins.

1. At the top right of the home page, click the Export icon.
2. Select **CSV to Download**.
3. Select **Export All Objects** or **Export Selected Objects Only**.
4. If you select **Export Selected Objects Only**, select the objects to export.
5. Click **Save & Export**.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_warning.png)

Warning We aren't responsible for the security, privacy, or protection of data in external storage. To prevent unwanted access, secure the external environment appropriately.