---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a27e2af2d145fc6e159b14a5ca3fda892006be6bcf9c4d9ef0a3f4c4a453967
title: MDP Update Data Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_manage_changes_manually.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_manage_changes_manually.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 795636ddefb10cf0032eee655f1ad7f9585439783505b7a1b6b66c1c6e569f95
description: You can edit raw measurement data for specific data in a data stream. Dimension data can’t be edited and remains as is. Also, dimension values appear as they do in the raw data. If you made changes in the Dimension Explorer, you don’t see those changes here.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Update Data Manually

You can edit raw measurement data for specific data in a data stream. Dimension data can’t be edited and remains as is. Also, dimension values appear as they do in the raw data. If you made changes in the Dimension Explorer, you don’t see those changes here.

1. Navigate to the **Import** tab.
2. Expand **Data Streams List**.
3. Select the data stream that you want to modify.
4. From the toolbar, click **More**, and then select **Manual Data Update**.
5. Select the date that you want to edit data for.
6. Go to the row where measurement data exists and enter a new value.
7. Click **Done**.

When editing measurement data manually, the platform deletes the updated row from the original data stream and creates a new data stream. This data stream doesn’t appear in the Data Streams List, but it’s linked to the original data stream. You can view the manual updates in the data stream’s log under **Manual Update Logs**.