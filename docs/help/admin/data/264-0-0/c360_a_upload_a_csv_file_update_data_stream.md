---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f796a1af740014b479bd74ab7e8ca8536473e32a671bac111306d122563e09c2
title: Data Stream Updates Using File Upload
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_upload_a_csv_file_update_data_stream.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_upload_a_csv_file_update_data_stream.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e41c5eef19e7c42b1b41f4b170ea1a13becc91216150911f6367aea43bbb1c6
description: Update the data of an existing data stream created using File Upload. Quickly update your data by re-uploading the revised CSV file with added or removed records. Updating data replaces the data that was previously stored in the associated Data Lake Object (DLO). It also ensures that the data stream is always current with the latest information.
products:
  - Data 360
release: "264"
---
# Data Stream Updates Using File Upload

Update the data of an existing data stream created using File Upload. Quickly update your data by re-uploading the revised CSV file with added or removed records. Updating data replaces the data that was previously stored in the associated Data Lake Object (DLO). It also ensures that the data stream is always current with the latest information.

Before you upload data, verify that your file is less than 2 GB and has a maximum of 1,050 columns. Use the four-digit ("yyyy") format for date and time records that include a year. When data from an ingested file uses the two-digit ("yy") format, additional date and time pattern rules for the ["year"](https://docs.oracle.com/javase/8/docs/api/java/text/SimpleDateFormat.html) are applied. This can result in an unexpected date value.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important File updates aren't supported while the last run status is **Pending**, **Extracting**, or **In Progress**. Wait until the data stream status is **Active** and the last run status shows **Success** or **Error** before uploading a new file.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important To update an existing data stream, upload a revised file with columns that exactly match the original file. If the columns don't match, your data won't upload correctly.

You can update a data stream created with File Upload from the data streams list view or the overview page.

## Data Streams List View

You can view data streams created from an uploaded file on the list view page. To update a file for a specific data stream, go to your data stream and use the dropdown option on the right side of the page to select this option.

![Data streams list view displaying the option to update an existing data stream with a local file upload.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_file_upload_data_streams_list_view.png)

## Data Stream Overview

After you create a new data stream using an uploaded file, you can see its details on its overview page. Additionally, you can find the option to update your file.

![Data stream overview displaying the option to update an existing data stream with a local file upload.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_file_upload_data_streams_overview.png)