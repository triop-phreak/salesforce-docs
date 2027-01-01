---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c5b430af2d9ff6ca302686edddc6e28d94c0a3dbe5fd3a6efd25447a26d7224
title: MDP Create an Amazon Seller Central Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_amznseller_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_amznseller_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 587cc0daf12dd76354cc2ea27d910657113cbf1aa2b4669a03b82a37797bf207
description: Connect your advertising and ecommerce data to bring in sales data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Create an Amazon Seller Central Data Stream

Connect your advertising and ecommerce data to bring in sales data.

1. On the **Import** tab, expand **Data Streams List**.
2. Click **Add New**.
3. Select the **Amazon Seller Central** connector.
4. In the General section, add an authentication.
5. In the Authentication Properties window, from the **Market Place** dropdown, select the location where you sell your products.
    
    You can have one marketplace per data stream. If you’re using more than one marketplace in your account, create another data stream for this marketplace. You can create as many data streams as needed.
6. Click **Next**.
7. Enter your Amazon Seller Central credentials. Amazon sometimes requests your approval to share some of your data with MDP.
8. To change the mapping, at the bottom of the Create New Stream page, select **Map to Mode**.
9. To apply advanced settings, at the bottom of the Create New Stream page, select **Advanced Settings**.
10. Click **Create**.

Quality check your data.

1. Create a report in Amazon Seller Central for the date range and then process the relevant data stream in MDP for the same date range.
2. Create a report, or pivot table in MDP containing the same dimensions and measurements for the same report and date range.
3. Compare the measurement totals and make sure that they align.