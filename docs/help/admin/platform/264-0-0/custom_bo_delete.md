---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ecee209e9ea822adb98b7bdb02ab6991702a6faf53991d4fb2c2f0f34e70777
title: Delete a Big Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custom_bo_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custom_bo_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02d7da89acf8225a8ccdf78a855d6e85eadd7d529261eeee1e3063480eb3218d
description: When you delete a custom big object, Salesforce doesn’t add it to the Recycle Bin. Instead, deleted big objects appear in the Deleted Objects list for 15 days. During this time, the big object and its data are soft deleted, meaning you can restore or permanently erase (flag for hard delete) the big object and its data. After 15 days, the big object and its data are automatically flagged for hard delete.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Delete a Big Object

When you delete a custom big object, Salesforce doesn’t add it to the Recycle Bin. Instead, deleted big objects appear in the Deleted Objects list for 15 days. During this time, the big object and its data are soft deleted, meaning you can restore or permanently erase (flag for hard delete) the big object and its data. After 15 days, the big object and its data are automatically flagged for hard delete.

Salesforce runs a background job to completely remove big objects that have been flagged for hard-delete from your org. The job doesn’t run immediately, but you can’t access these large objects because they no longer appear in the Deleted Objects list.

Soft-deleted big objects and their data always count against your org’s limits. Big objects that are flagged for hard delete, but the background job hasn’t yet removed, also count. After the background job removes these big objects, they no longer count against your org’s limit.

1. From Setup, enter Big Objects in the Quick Find box, then select **Big Objects**.
2. Click **Del** next to the object that you want to delete.
3. When prompted, select the **Yes, I want to delete the Big Object** checkbox to confirm and click **Delete**.
    
    The big object is soft deleted and remains in the Deleted Objects list for 15 days.
4. To permanently erase (flag for hard-delete) the big object, click **Deleted Big Object**.
5. Click **Erase** next to the big object you want to permanently erase.
6. When prompted, select the **Yes, I want to permanently delete the Big Object** checkbox to confirm and click **Delete**.
    
    The big object is flagged for hard-delete and can no longer be restored.