---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1412ef9ba2be5c27fa867bbef52056a984ed25468866c229fa5125aa7cd7329c
title: MDP Create an Order Management System Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_streams_api_connect_order_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_streams_api_connect_order_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9baa9fd1f2f8e7a9c693f5a03592182de7f93a6d08b02c9c55141439e4b77c79
description: To connect your Order Management System (OMS) data to MDP to pull orders, fulfillment, shipping, payment processing, and more, you create an API data stream.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Create an Order Management System Data Stream

To connect your Order Management System (OMS) data to MDP to pull orders, fulfillment, shipping, payment processing, and more, you create an API data stream.

1. On the **Import** tab, expand **Data Streams Lists**.
2. Click **Add New**.
3. Select the **Order Management System** connector.
4. In the General section, enter your OMS credentials. The account you’re pulling data for is selected.
5. Select the advertiser that you’re pulling data for.
6. To change the mapping, click **Mapping**. You can always access mapping by selecting **Map to Model** at the bottom of the **Create New Stream** page.
7. To define advanced settings for the data stream, at the bottom of the Create New Stream page, select **Advanced Settings**.
8. Click **Create**.

Quality check your data.

1. To create a match between the order key in MDP to the order in OMS, use the URL in OMS. The order key appears at the end of the URL.
2. Create a report in the OMS platform for the date range and then process the relevant data stream in MDP for the same date range.
3. Create a report, or pivot table in MDP containing the same dimensions and measurements for the same report and date range.
4. Compare the measurement totals and make sure that they align.

#### See Also

- [Mapping Your Source Data in MDP](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_mapping.htm&release=264.0.0&type=5 "Mapping connects the source fields in your uploaded file to the corresponding Marketing Cloud Intelligence Data Pipelines fields. MDP uses machine learning algorithms to map your data. The mapping process is similar regardless of which method you use to upload your data, with some minor differences. If you’re using an API connector to upload your data, MDP automatically maps the fields for you, but you can make changes to the mapping. If you’re using TotalConnect, MDP identifies the most suitable data stream type according to your data and offers an initial mapping suggestion.")
- [MDP Define Additional Settings to a Data Stream](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_adv_streams_settings.htm&release=264.0.0&type=5 "Define additional settings to your data stream, such as ignore empty rows, execute only when part of a workflow and more. The settings are dynamic according to the data stream type you’re creating or editing.")