---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2facd9230372e38daa80775f5bd01050ad3c195344e4206c587f602253d654c6
title: MDP Send Data via Email to the Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_adv_streams_refresh_send.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_refresh_send.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cc157d48aa046f47418598df64cd9ae77fd85aa991895d289db615df41dfce6
description: This method allows you to send files via email to the data stream. Every data stream has its own unique email address and can accept attachments or files downloaded through links.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Send Data via Email to the Data Stream

This method allows you to send files via email to the data stream. Every data stream has its own unique email address and can accept attachments or files downloaded through links.

You typically use this method when a data stream is updated regularly. You can set up the automatic data stream update when creating a new data stream or within an existing data stream.

Available for TotalConnect data streams.

1. Navigate to the **Import** tab.
2. Expand **Data Streams List**.
3. Select the data stream that you want to modify.
4. At the top right-hand corner of the page, click **Automate Data Refresh**.
    
    ![automate data refresh with email](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_streams_refresh_email.png)
5. Click **Copy Email Details**.
6. To forward a file to a TotalConnect data stream via email, add it as an attachment to the email, or include a direct download link in the email’s body. If you’re using a link, make sure that it isn’t login-protected and that it allows for non-restricted downloads of the file you’re uploading.