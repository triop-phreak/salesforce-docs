---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca3422363f6a6889257305b7ca53131ae052e5f918dd3d33dfab28a616587212
title: Set Up a Google Cloud Storage File Location in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_set_up_google_cloud_location.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_set_up_google_cloud_location.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 708422b129615cbed1f35b397156c47c5e53d77a7f40dd110a3a582128baa257
description: Import and export files with Google Cloud Storage. Directly transferring files from Google Cloud Storage is faster than transferring them from the Enhanced FTP server that’s built in to Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Set Up a Google Cloud Storage File Location in Marketing Cloud Engagement

Import and export files with Google Cloud Storage. Directly transferring files from Google Cloud Storage is faster than transferring them from the Enhanced FTP server that’s built in to Marketing Cloud Engagement.

To complete this task, you must have administrative permissions to view and manage file locations.

1. In Google Cloud Storage, create a service account with the Read, List, and Write permissions.
2. Download the service account’s credential file.
3. In Marketing Cloud Engagement setup, in the Quick Find box, enter file, and then select **File Locations**.
4. Click **Create**.
5. Complete the information in the Properties section.
    1. For **Name**, enter a unique name that’s recognizable when you create an activity in Marketing Cloud Engagement.
    2. For **External Key**, enter a unique key that identifies the file location when using the API.
    3. For **Description**, enter details that help further identify the file location when you create an activity in Marketing Cloud Engagement.
6. For the location type, select **Google Cloud Storage**.
7. Complete the location Information.
    1. For **Bucket Name**, enter the name of your bucket in Google Cloud Storage.
    2. For **Relative Path**, enter the relative location inside the bucket. Don’t use a leading or trailing forward slash ("/") in your path.
8. Upload the credential file that you downloaded from Google Cloud Storage.
9. Save the file location.

#### See Also

- [Configure a Trigger Automation](https://help.salesforce.com/s/articleView?id=mktg.mc_as_define_a_file_trigger_automation.htm&language=en_US)
- [How to Use the File Transfer Activity in Automation Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_as_using_the_file_transfer_activity.htm&language=en_US)