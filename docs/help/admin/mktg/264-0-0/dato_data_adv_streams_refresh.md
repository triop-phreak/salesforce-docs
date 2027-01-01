---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87cf72888b88f6b5d1bfc20bf177d5d990b84924c2d04ab80beffb6a44d59ac6
title: Automatic Data Refresh in Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_adv_streams_refresh.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams_refresh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8bd9523f717d6fda67eede481af3a75dcff3e772cb06de187e6fb81e58d0abd
description: You can use automatic data refresh to import data from a third-party technical vendor or to have data sent automatically via email or FTPS/SFTP. Automatic data refresh allows you to avoid uploading your data manually each time new data must be ingested into the data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Automatic Data Refresh in Data Streams

You can use automatic data refresh to import data from a third-party technical vendor or to have data sent automatically via email or FTPS/SFTP. Automatic data refresh allows you to avoid uploading your data manually each time new data must be ingested into the data stream.

Using automatic data refresh you configure your schedule frequency and other settings related to your data refresh automation in TotalConnect and API data streams. You can define automatic data refresh in two places.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Certain settings can differ between TotalConnect and API data streams.

![auto refresh data streams](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_streams_autorefresh.png)

You can click the **Automate Data Refresh** button at the top-right corner of the Data Stream window, which appears throughout the entire data ingestion process (1). Or when defining or editing advanced settings, click the **Edit** icon (2).

- **[Import Data via Technical Vendor](https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams_refresh_import.htm&release=264.0.0&type=5)**  
    Importing data via technical vendors schedules the data stream to update automatically via a remote server. This method tells the platform to import files from remote servers according to the delivery method of your choice. The settings are dynamic and based on the technical vendor you select. Typically, you use this method when you want to retrieve data from an external source and have it update automatically. Available for TotalConnect data streams.
- **[Send Data via Email to the Data Stream](https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams_refresh_send.htm&release=264.0.0&type=5)**  
    This method allows you to send files via email to the data stream. Every data stream has its own unique email address and can accept attachments or files downloaded through links.
- **[Upload Files Using FTPS or SFTP](https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams_upload.htm&release=264.0.0&type=5)**  
    This method allows you to upload files into a TotalConnect data stream by using an FTPS or SFTP connection. Available for TotalConnect Data Streams