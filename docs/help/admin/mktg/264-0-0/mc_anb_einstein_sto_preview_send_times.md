---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f68a30ebc04daee6dd67786b429cced2b4cc625e26b7533fbcb09c0bb714b7cc
title: Preview Optimal Send Times
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_anb_einstein_sto_preview_send_times.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_sto_preview_send_times.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6e69b9981cf3cc972afd7bb2ab48f7f820cee34d1f2c8e2f8641160ba97adb0
description: Review potential times that Einstein can send messages to the contacts in a data extension. If a data extension has numerous rows, previews are based on sampling data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Preview Optimal Send Times

Review potential times that Einstein can send messages to the contacts in a data extension. If a data extension has numerous rows, previews are based on sampling data.

In most cases, a data extension preview is built within a few minutes. To estimate how long it takes to build the preview, check the progress indicator.

When the data extension that a preview is based on is deleted, the preview is removed from the list 90 days after the extension is deleted.

1. In Marketing Cloud Engagement, select **Einstein**.
2. Click **Einstein Overview**.
3. Click **Preview**.
4. Select a data extension.
5. Set a sending time frame.
6. Click **Done**.
    
    The preview starts building. You can navigate away while the build is in progress.
7. When the progress indicator shows Complete, click the preview to open the graph.

- **[Refresh a Send Time Preview](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_sto_refresh_preview.htm&release=264.0.0&type=5)**  
    After you create a preview of a data extension in Marketing Cloud Engagement, you can refresh it to find out if Einstein’s optimal send times have changed.
- **[Delete a Send Time Preview](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_sto_delete_preview.htm&release=264.0.0&type=5)**  
    When a preview is no longer useful, you can delete it from Marketing Cloud Engagement. If you delete a data extension that a preview is based on, the preview is available for 90 days after deletion.

#### See Also

- [Einstein Send Time Optimization for Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_einstein_sto.htm&language=en_US)