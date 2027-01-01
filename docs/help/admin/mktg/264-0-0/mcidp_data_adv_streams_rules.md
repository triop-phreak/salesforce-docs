---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b564dc7fdf0a002a2f320569157a17c01ad7503a066c561112def1d5f3b1b89
title: MDP Data Load Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_adv_streams_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 247c0c9213ee6c6b408846769296ec3def81369a85487ce7b371e75ec1d7a34c
description: You can use Data Load rules to filter out unwanted data before you upload it to Marketing Cloud Intelligence Data Pipelines. Create a load rule to set the criteria for the data that you want to upload. Then apply that rule to a data stream, and then apply a rule to filter out data before it’s loaded. For example, you want to upload data from your latest campaign, but due to an input error, the campaign dates are incorrect in your spreadsheet. Rather than create another spreadsheet, you can create a rule that tells MDP to ignore this campaign’s data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Data Load Rules

You can use Data Load rules to filter out unwanted data before you upload it to Marketing Cloud Intelligence Data Pipelines. Create a load rule to set the criteria for the data that you want to upload. Then apply that rule to a data stream, and then apply a rule to filter out data before it’s loaded. For example, you want to upload data from your latest campaign, but due to an input error, the campaign dates are incorrect in your spreadsheet. Rather than create another spreadsheet, you can create a rule that tells MDP to ignore this campaign’s data.

- **[MDP Create a Load Rule](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_rules_create.htm&release=264.0.0&type=5)**  
    Data load rules filter out unwanted data before you upload data to Marketing Cloud Intelligence Data Pipelines. After you create load rules, they can be applied to data streams.
- **[MDP Add Load Rules to a Data Stream](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_rules_add.htm&release=264.0.0&type=5)**  
    Add load rules to a data steam to filter out unwanted data.