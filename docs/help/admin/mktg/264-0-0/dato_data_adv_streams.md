---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d22ce49d9d0829997c21ff35bf8666889f357bdfdf3a7288acf5172aed64646
title: Advanced Settings in Data Streams in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_adv_streams.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09e80645dbb8b04a89e56bc48b421bd65418986b723fea93a029396e35d617df
description: Define advanced settings to your data stream to select load modes, load rules, or configure additional settings. The available settings vary based on the type of data stream that you’re creating.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Advanced Settings in Data Streams in Marketing Cloud Intelligence

Define advanced settings to your data stream to select load modes, load rules, or configure additional settings. The available settings vary based on the type of data stream that you’re creating.

- **[Data Stream Version History](https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams_history.htm&release=264.0.0&type=5)**  
    Use data stream version history to save versions of your data streams. Save your changes without processing the data, and then edit the data stream later. Create versions to compare their settings and apply the settings that you prefer.
- **[Automatic Data Refresh in Data Streams](https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams_refresh.htm&release=264.0.0&type=5)**  
    You can use automatic data refresh to import data from a third-party technical vendor or to have data sent automatically via email or FTPS/SFTP. Automatic data refresh allows you to avoid uploading your data manually each time new data must be ingested into the data stream.
- **[Configure Data Stream Refresh and Frequency](https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams_configure.htm&release=264.0.0&type=5)**  
    If you’re creating or editing an API connector data stream, you can define the frequency and schedule for refreshing the data stream.
- **[Define Data Stream Attributes](https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams_attrib.htm&release=264.0.0&type=5)**  
    You can define or modify the data stream attributes, including custom attributes and channels.
- **[Data Load Modes](https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams_updates.htm&release=264.0.0&type=5)**  
    When Marketing Cloud Intelligence receives new data, it checks whether the dates contained in the file are new or if they overlap with a previous file that was processed. If the dates are new, the information is added to the data stream. If the dates are already accounted for, the specified load mode determines how the new data is displayed.
- **[Data Load Rules](https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams_rules.htm&release=264.0.0&type=5)**  
    You can use Data Load rules to filter out unwanted data before you upload it to Marketing Cloud Intelligence. Create a load rule to set the criteria for the data that you want to upload. Then apply that rule to a data stream, and then apply a rule to filter out data before it’s loaded. For example, you want to upload data from your latest campaign, but due to an input error, the campaign dates are incorrect in your spreadsheet. Rather than create another spreadsheet, you can create a rule that tells Marketing Cloud Intelligence to ignore this campaign’s data.
- **[Apply Parent-Child Relationships to Share Attributes Across Data Streams](https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams_share.htm&release=264.0.0&type=5)**  
    To share dimensional values across data streams, you can create parent-child relationships.
- **[Define Additional Settings to a Data Stream](https://help.salesforce.com/s/articleView?id=mktg.dato_data_adv_streams_settings.htm&release=264.0.0&type=5)**  
    Define additional settings to your data stream, such as ignore empty rows, execute only when part of a workflow and more. The settings are dynamic according to the data stream type you’re creating or editing.