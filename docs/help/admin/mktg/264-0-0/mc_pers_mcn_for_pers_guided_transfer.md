---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5159f0dfd9cd8916d397d20667e190d90b97ee3a25472a1b63d552457bf387e9
title: Transferring Marketing Cloud Personalization Data Using the Guided Transfer Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_guided_transfer.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71439e7a38321a057194fed6db8ad7193d4ce15cc7327aca9281e56d9e325123
description: Use the guided transfer process to connect your Marketing Cloud Personalization dataset to your Salesforce org, deploy its data model to Data 360, and send your converted sitemap to Data 360. Unlike the legacy export tools, the guided transfer runs entirely from Marketing Cloud Personalization. There’s no need to export metadata or catalog data using the legacy export tools, or use data kits to transfer data to Data 360.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Transferring Marketing Cloud Personalization Data Using the Guided Transfer Process

Use the guided transfer process to connect your Marketing Cloud Personalization dataset to your Salesforce org, deploy its data model to Data 360, and send your converted sitemap to Data 360. Unlike the legacy export tools, the guided transfer runs entirely from Marketing Cloud Personalization. There’s no need to export metadata or catalog data using the legacy export tools, or use data kits to transfer data to Data 360.

- **[What to Know About Using the Guided Transfer Process](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_what_to_know.htm&release=264.0.0&type=5)**  
    Before you start a guided transfer of Marketing Cloud Personalization data, review the requirements and the sequence of steps. Complete the steps in order, because you can’t send your converted sitemap to Data 360 until you deploy your metadata.
- **[Data Spaces and the Guided Transfer](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_data_spaces.htm&release=264.0.0&type=5)**  
    During a guided transfer, you choose the Data 360 data space that stores your Marketing Cloud Personalization dataset’s records. The default data space uses shared Data 360 objects, and other data spaces use prefixed objects that are isolated from each other.
- **[Create an External Client App for the Guided Transfer](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_eca_create.htm&release=264.0.0&type=5)**  
    The first step in the guided transfer is to create an External Client App. You use this app in your Salesforce org to authorize Marketing Cloud Personalization to deploy your data model, data streams, and metadata to the org. Create a separate External Client App for each dataset that you connect.
- **[Connect Your Marketing Cloud Personalization Dataset to Your Salesforce Org](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_connect.htm&release=264.0.0&type=5)**  
    Connect your Marketing Cloud Personalization dataset to a Salesforce production or sandbox org by using the consumer key and consumer secret from your External Client App. You can also configure an optional Amazon S3 destination.
- **[Deploy Your Marketing Cloud Personalization Metadata to Data 360](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_deploy.htm&release=264.0.0&type=5)**  
    Deploy your Marketing Cloud Personalization metadata to create the Data 360 connections, data streams, and data model objects that receive your dataset’s data, including the web connector that your converted sitemap requires.
- **[Data 360 Objects Created by the Metadata Deployment](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_objects.htm&release=264.0.0&type=5)**  
    Review the connections, data streams, and data model objects (DMOs) that a guided transfer metadata deployment creates in Data 360. Some objects are created only when you include the Amazon S3 connection or enable specific catalog types.
- **[Convert and Send Your Sitemap to Data 360](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_sitemap.htm&release=264.0.0&type=5)**  
    After you deploy your metadata, convert your Marketing Cloud Personalization sitemap to the Salesforce Interactions SDK format. Then send it to your connected org, where it’s hosted and served to your website.
- **[Confirm That Data 360 Is Receiving Events](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_confirm_events.htm&release=264.0.0&type=5)**  
    After your website loads your converted Marketing Cloud Personalization sitemap, verify that web engagement events from your site are arriving in Data 360.
- **[Redeploy Metadata After Modifying the Data Model](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_redeploy.htm&release=264.0.0&type=5)**  
    When you add, change, or remove objects and attributes in Marketing Cloud Personalization, redeploy your metadata to update Data 360.
- **[Troubleshoot the Guided Transfer Process](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_troubleshooting.htm&release=264.0.0&type=5)**  
    Find causes and resolutions for common issues when you connect your Marketing Cloud Personalization dataset, deploy metadata, or send your sitemap during a guided transfer.