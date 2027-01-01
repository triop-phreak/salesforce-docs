---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed4845336449c912b63b986de6475d620307431884ce94a25e93ca9f612ff7e3
title: Automated Global Promotions Management Data Sync in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_mc_data_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_mc_data_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0cd62caf976c2495f6c36a5ee518dc7ca6c06fe97165dacdc73d585b844aaed9
description: Global Promotions Management relies on the Marketing Cloud Connect managed package to send data from the Global Promotions Management org to a Marketing Cloud Engagement instance. The marketing journeys that are created in the connected Engagement org for activated promotions use the Global Promotions Management data to send out promotion launch emails. The admin must install and set up Marketing Cloud Connect in the Global Promotions Management org and in the connected Engagement instance. After setting up Marketing Cloud Connect, the admin must create Synchronized Data Sources for Global Promotions Management objects in the Engagement instance.
products:
  - Marketing
release: "264"
---
# Automated Global Promotions Management Data Sync in Marketing Cloud Engagement

Global Promotions Management relies on the Marketing Cloud Connect managed package to send data from the Global Promotions Management org to a Marketing Cloud Engagement instance. The marketing journeys that are created in the connected Engagement org for activated promotions use the Global Promotions Management data to send out promotion launch emails. The admin must install and set up Marketing Cloud Connect in the Global Promotions Management org and in the connected Engagement instance. After setting up Marketing Cloud Connect, the admin must create Synchronized Data Sources for Global Promotions Management objects in the Engagement instance.

1. **[Install and Set Up Marketing Cloud Connect Package](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_mc_data_sync_package.htm&release=264.0.0&type=5)**  
    Install the Marketing Cloud Connect managed package in the Global Promotions Management org. Complete the package’s set up in the Global Promotions Management org and the Marketing Cloud Engagement instance.
2. **[Provide Marketing Cloud Connect API User Access to Global Promotions Management](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_mc_data_sync_object_permission.htm&release=264.0.0&type=5)**  
    The Marketing Cloud Connect API user connects the Global Promotions Management org and the Marketing Cloud Engagement instance. To ensure that Global Promotions Management data is sent to the connected Engagement instance, provide the Marketing Cloud Engagement Connect API user access to Global Promotions Management and its objects.
3. **[Access Global Promotions Management Data in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_mc_data_sync_extension.htm&release=264.0.0&type=5)**  
    The marketing journeys that send the promotion launch emails for activated promotions require data from Global Promotions Management objects. Use Synchronized Data Sources in Marketing Cloud Engagement to access the data that is stored in Global Promotions Management objects. Create Synchronized Data Sources for the Global Promotions Management objects whose data the marketing journeys use.

#### See Also

- [_Trailhead_: Use Marketing Cloud Connect to Integrate with Salesforce CRM](https://trailhead.salesforce.com/content/learn/trails/use-marketing-cloud-connect)