---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1664b16988805d8b01bc21969b46fc48c5974ac15e583157c8a27311e3f6b843
title: MDP Prerequisites for Creating an API Data Stream Using the Order Management System Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_order_prereq.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_order_prereq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8598817ba1fc5aa8bfe65f60c92ad807ec99fc1398be2e3807b94f99f5b6546d
description: To create an API data stream for OMS, you enable using multiple currencies. Then, when products have different currencies, Marketing Cloud Intelligence Data Pipelines converts the currency to the currency selected in MDP.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Prerequisites for Creating an API Data Stream Using the Order Management System Connector

To create an API data stream for OMS, you enable using multiple currencies. Then, when products have different currencies, Marketing Cloud Intelligence Data Pipelines converts the currency to the currency selected in MDP.

The user must have Admin permissions in Order Management System (OMS) to authenticate with MDP.

1. In Order Management Setup, expand **Company Settings**, and click **Company Information**.
    
    ![In Order Management Setup, Company Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_api_prereq.png)
    
    Click **Edit** and select **Activate Multiple Currencies**.
    
    ![Edit company info, activate multiple currencies](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_multi_currencies.png)