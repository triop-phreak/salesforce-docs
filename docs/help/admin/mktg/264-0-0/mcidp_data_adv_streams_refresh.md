---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05c3bf2cc5b59acc4376ceca5968d04f7f99fbb8a76e1234727e638d0c58425c
title: MDP Automatic Data Refresh in Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_adv_streams_refresh.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_refresh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e60a627a13b4418b869f2f7ec5139e683901ba40934f68c463dd1b0b6b163e3
description: You can use automatic data refresh to import data from a third-party technical vendor or to have data sent automatically via email or FTPS/SFTP. Automatic data refresh allows you to avoid uploading your data manually each time new data must be ingested into the data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Automatic Data Refresh in Data Streams

You can use automatic data refresh to import data from a third-party technical vendor or to have data sent automatically via email or FTPS/SFTP. Automatic data refresh allows you to avoid uploading your data manually each time new data must be ingested into the data stream.

Using automatic data refresh you configure your schedule frequency and other settings related to your data refresh automation in TotalConnect and API data streams. You can define automatic data refresh in two places.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/images/icon_note.png)

Note Certain settings can differ between TotalConnect and API data streams.

![auto refresh data streams](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_streams_autorefresh.png)

You can click the **Automate Data Refresh** button at the top-right corner of the Data Stream window, which appears throughout the entire data ingestion process (1). Or when defining or editing advanced settings, click the **Edit** icon (2).

- **[MDP Import Data via Technical Vendor](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_refresh_import.htm&release=264.0.0&type=5)**  
    Importing data via technical vendors schedules the data stream to update automatically via a remote server. This method tells the platform to import files from remote servers according to the delivery method of your choice. The settings are dynamic and based on the technical vendor you select. Typically, you use this method when you want to retrieve data from an external source and have it update automatically. Available for TotalConnect data streams.
- **[MDP Send Data via Email to the Data Stream](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_refresh_send.htm&release=264.0.0&type=5)**  
    This method allows you to send files via email to the data stream. Every data stream has its own unique email address and can accept attachments or files downloaded through links.
- **[MDP Upload Files Using FTPS or SFTP](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_upload.htm&release=264.0.0&type=5)**  
    This method allows you to upload files into a TotalConnect data stream by using an FTPS or SFTP connection. Available for TotalConnect Data Streams