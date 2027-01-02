---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d29c7cfc2d70e5ee8846fdda768f576772956fc600c9cbf059a75aad5cfaa12
title: Enable the Cache Management Trigger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-enable-the-cache-management-trigger.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-enable-the-cache-management-trigger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7da8e43265ccbac76cf8ab5e82647be72ab4542f66519d99356eb9fbf137cbc
products:
  - Industry Solutions
---
# Enable the Cache Management Trigger

Enabling the CacheAPI.CacheManagement trigger is a prerequisite for using the Regenerate Cache APIs.

1.  From Setup, in the **Quick Find** box enter `Custom Settings`.

2.  Click **Custom Settings**. The Custom Settings page appears.

3.  Click **T** in the index across the top of the page and navigate to Trigger Setup.

4.  Next to Trigger Setup, click **Manage**. The Custom Setting page for the Trigger Setup appears.

5.  If the trigger doesn't exist, click **New**. If it does exist, click **Edit** beside the name. The Trigger Setup Edit page appears.

6.  If you clicked **New** in the previous step, in the **Name** field, enter `CacheAPI.CacheManagement`.

7.  Make sure **Trigger On** is selected.

8.  Click **Save**.
