---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78266ef5e8bc5b674f4f0b923965fcb6b3d6ffd87a456ededbf922c6acf40391
title: Deleting Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-large-data-volumes-bp/guides/cce/ldv-deployments/ldv-deployments-techniques-deleting-data.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-techniques-deleting-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 07c607b60b22d7490ea90d018e90ffbb53c72a511207c88f3bfc3eba612edb52
products:
  - Salesforce Platform
---

# Deleting Data

The Salesforce data deletion mechanism can have a profound effect on the performance of large data volumes. Salesforce uses a [Recycle Bin](https://help.salesforce.com/s/articleView?id=xcloud.recycle_bin.htm&type=5) metaphor for data that users delete. Instead of removing the data, Salesforce flags the data as deleted and makes it visible through the Recycle Bin. This process is called soft deletion. While the data is soft deleted, it still affects database performance because the data is still resident, and deleted records have to be excluded from any queries. However, items in the Recycle Bin don’t count against an org’s storage usage. There isn’t a limit on the number of deleted items that the Recycle Bin can hold.

Deleted items remain in the Recycle Bin for 15 days, and during that time they can be restored. You also manually empty the Recycle Bin by using the UI, the API, or Apex. After 15 days, items are scheduled for hard deletion from the Recycle Bin. Salesforce doesn’t guarantee the exact time that the Recycle Bin permanently deletes these items.

In addition, Bulk API and Bulk API 2.0 support a hard delete option, which allows records to bypass the Recycle Bin and become immediately available for deletion. We recommend that you use the Bulk API 2.0’s hard delete function to delete large data volumes.

If you want to delete records from a sandbox org’s custom objects immediately, you can truncate those custom objects. Contact Salesforce Customer Support for assistance with this task.

