---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a2a44edbe4d09e1bfc2454b8fdb64fe3c642072fac3fb50dd081f8b521cfb9a
title: MDP Create an Amazon Vendor Central Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_amznvendor_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_amznvendor_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b7dd6486f2a544e431ffc635566f3fd55bd363ac510de17701b2ab0e64e6d19
description: Connect your Amazon Vendor Central data to Marketing Cloud Intelligence Data Pipelines.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Create an Amazon Vendor Central Data Stream

Connect your Amazon Vendor Central data to Marketing Cloud Intelligence Data Pipelines.

1. On the **Import** tab expand **Data Streams Lists**.
2. Click **Add New**.
3. Select the **Amazon Vendor Central** connector.
4. In the General section, add an authentication.
5. In the Authentication Properties window, from the **Market Place** dropdown, select the location where you sell your products.
    
    You can have one marketplace per data stream. If you’re using more than one marketplace in your account, create another data stream for this marketplace. You can create as many data streams as needed.
6. Click **Next**.
7. Enter your Amazon Vendor Central credentials. Amazon sometimes requests your approval to share some of your data with MDP.
8. To change the mapping, at the bottom of the Create New Stream page, select **Map to Mode**.
9. To apply advanced settings, at the bottom of the Create New Stream page, select **Advanced Settings**.
10. Click **Create**.

Quality check your data.

1. Create a report in the Amazon Vendor Central platform for the date range and then process the relevant data stream in MDP for the same date range.
2. Create a report, or pivot table in MDP containing the same dimensions and measurements for the same report and date range.
3. Compare the measurement totals and make sure they align.