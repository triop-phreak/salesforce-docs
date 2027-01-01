---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 627e0dc1de3d1dca4fdc64610e590bb9e2f4d7102062ce456ac28975cf8d3e51
title: MDP Advanced Settings in Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_adv_streams.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c1178cc6533ba5b732c16037c247775bff8ecee15f2b03f9712341d1519afc1
description: Define advanced settings to your data stream to select load modes, load rules, or configure additional settings. The available settings vary based on the type of data stream that you’re creating.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Advanced Settings in Data Streams

Define advanced settings to your data stream to select load modes, load rules, or configure additional settings. The available settings vary based on the type of data stream that you’re creating.

- **[Data Stream Version History](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_history.htm&release=264.0.0&type=5)**  
    Use data stream version history to save versions of your data streams. Save your changes without processing the data, and then edit the data stream later. Create versions to compare their settings and apply the settings that you prefer.
- **[MDP Automatic Data Refresh in Data Streams](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_refresh.htm&release=264.0.0&type=5)**  
    You can use automatic data refresh to import data from a third-party technical vendor or to have data sent automatically via email or FTPS/SFTP. Automatic data refresh allows you to avoid uploading your data manually each time new data must be ingested into the data stream.
- **[MDP Configure Data Stream Refresh and Frequency](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_configure.htm&release=264.0.0&type=5)**  
    If you’re creating or editing an API connector data stream, you can define the frequency and schedule for refreshing the data stream.
- **[MDP Define Data Stream Attributes](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_attrib.htm&release=264.0.0&type=5)**  
    You can define or modify the data stream attributes, including custom attributes and channels.
- **[MDP Define How Updates Affect Existing Data](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_updates.htm&release=264.0.0&type=5)**  
    Define how new data updates the existing data in the data stream by changing the load mode.
- **[MDP Data Load Rules](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_rules.htm&release=264.0.0&type=5)**  
    You can use Data Load rules to filter out unwanted data before you upload it to Marketing Cloud Intelligence Data Pipelines. Create a load rule to set the criteria for the data that you want to upload. Then apply that rule to a data stream, and then apply a rule to filter out data before it’s loaded. For example, you want to upload data from your latest campaign, but due to an input error, the campaign dates are incorrect in your spreadsheet. Rather than create another spreadsheet, you can create a rule that tells MDP to ignore this campaign’s data.
- **[MDP Apply Parent-Child Relationships to Share Attributes Across Data Streams](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_share.htm&release=264.0.0&type=5)**  
    To share dimensional values across data streams, you can create parent-child relationships.
- **[MDP Define Additional Settings to a Data Stream](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_settings.htm&release=264.0.0&type=5)**  
    Define additional settings to your data stream, such as ignore empty rows, execute only when part of a workflow and more. The settings are dynamic according to the data stream type you’re creating or editing.