---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64edd2e0611e90d2a2820caa8ceb1de5333c1013ea00bd79c84925ca83e7c1d3
title: Manage Send Time Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_manage_send_time_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_manage_send_time_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ad38e75d9f5f7f3b53769ae2ee0a7fe6c2f7b90afac58ca74b0137e2a987819
description: As an admin, turn on send time attributes, define the send time attributes, and download the JSON file containing the send time attributes.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Manage Send Time Attributes

As an admin, turn on send time attributes, define the send time attributes, and download the JSON file containing the send time attributes.

## Turn on Send Time Attributes

Turn on send time attributes before you set it up.

1. From **Setup**, enter Send Time Attributes in the Quick Find box, and then select **Send Time Attributes**.
2. In **Enable Send Time Attributes**, turn on send time attributes.

## Add Send Time Attributes

Add unique send time attributes that your marketers require to track and manage sends.

1. From **Setup**, enter Send Time Attributes in the Quick Find box, and then select **Send Time Attributes**.
2. Click **Add Fields**.
3. Enter a unique name without spaces. Names are case-sensitive.
4. Select a data type.
5. Save your changes.

If your org has business units, set up send time attributes for business units. Otherwise, download the JSON file. Then, add a data source for each send time attribute in the flow.

## Import Send Time Attributes

To save time, import multiple send time attributes.

You need a CSV file to import send time attributes. Choose one of these methods.

- Use the sample CSV file with a pre-filled header row and sample data.
- Create a CSV file with a header row of Name and Data Type and each subsequent row with a send time attribute and its data type.

1. From **Setup**, enter Send Time Attributes in the Quick Find box, and then select **Send Time Attributes**.
2. In **Enable Send Time Attributes**, click **Import From File**.
3. To download a sample CSV file, click **Download a CSV template**.
4. Retain the pre-filled header row and replace the sample data with send time attributes and their data types.
5. Click **Upload Files** and select your CSV file, or drag the file to the page.
6. To import from the CSV file, click **Import**.
7. Save your changes.

If your org has business units, set up send time attributes for business units. Otherwise, download the JSON file. Then, add a data source for each send time attribute in the flow.

## Download JSON File

Send time attributes and their types are stored as a JSON string. To create reports based on send time attributes, the send time attributes are to be extracted from the JSON string and added as tabular data.

Do this task if your org doesn’t have a business unit.

Download the JSON schema file containing the JSON string of send time attributes.

1. From **Setup**, enter Send Time Attributes in the Quick Find box, and then select **Send Time Attributes**.
2. Click **Download Schema**.

Upload this file for batch data transform.

## View Send Time Attributes

View send time attributes and its values in Data Explorer.

Use these values to locate send time attributes and its values.

**Object Type**: **Data Model Object**

**Object**: **Engagement Email** for email and **Message Engagement** for other channels.

See Also

- _Salesforce Help:_ [Set Up Send Time Attributes for Business Units](https://help.salesforce.com/s/articleView?id=mktg.mktg_bu_set_up_send_time_attributes_for_business_units.htm&type=5&language=en_US)
- _Salesforce Help:_ [Flatten JSON data](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_flatten_json.htm&type=5&language=en_US)
- _Salesforce Help:_ [View Your Data in Data Explorer](https://help.salesforce.com/s/articleView?id=data.c360_a_view_your_data.htm&type=5&language=en_US)