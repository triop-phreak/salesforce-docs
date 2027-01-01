---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b6779de2045e1f87d414654f6f0ff551b0fabd0585b0955eb3607caba0a41bb
title: MDP Upload Files Using FTPS or SFTP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_adv_streams_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 222ec2161f6be590c9d2155588c0544a35486882636c99c555f886e78af77504
description: This method allows you to upload files into a TotalConnect data stream by using an FTPS or SFTP connection. Available for TotalConnect Data Streams
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Upload Files Using FTPS or SFTP

This method allows you to upload files into a TotalConnect data stream by using an FTPS or SFTP connection. Available for TotalConnect Data Streams

1. Navigate to the **Import** tab.
2. Expand **Data Streams List**.
3. Select the data stream that you want to modify.
4. At the top right-hand corner of the page, click **Automate Data Refresh**.
    
    ![Refresh data streams with ftp details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_streams_refresh_ftp.png)
    
    1. Click **Copy FTPS/SFTP Details**.
    2. Decide if you’re using FTPS or SFTP, and then add the unique details to the designated location in your external FTPS/FTPS service to send files to this data stream. Your data is refreshed every time a file is sent.
        
        If you’re using the same FTPS/SFTP client to send multiple files to multiple different data streams in the same workspace, it’s advisable to add a “$” and the data stream’s unique ID after the FTPS/SFTP user. For example, tgornenska@salesforce.com$123456. These additions ensure that your files are sent to the correct data stream in your workspace, because sometimes FTPS/SFTP clients cache your FTPS/SFTP username and password.