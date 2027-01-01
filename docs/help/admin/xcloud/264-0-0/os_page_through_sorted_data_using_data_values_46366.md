---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d85ef2df54ea4bd3b9428bc2bd141860ecd4c9f8b13c8e3298087ad6e2df3d57
title: Use Data Values and Page Through Sorted Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_page_through_sorted_data_using_data_values_46366.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_page_through_sorted_data_using_data_values_46366.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f47c699570c13c99d8e868783110ba65fee3af316cbc6babcdfbc3d41432cc51
description: If an Omnistudio Data Mapper Extract is expected to retrieve numerous records, you can use paging to retrieve a few at a time based on field values. For example, you can page through Accounts by Id.
products:
  - Omnistudio
release: "264"
---
# Use Data Values and Page Through Sorted Data

If an Omnistudio Data Mapper Extract is expected to retrieve numerous records, you can use _paging_ to retrieve a few at a time based on field values. For example, you can page through Accounts by Id.

Paging through results requires creating the ORDER BY and LIMIT settings for extraction.

- For ORDER BY, set to sort the data based on a specific field.
- For LIMIT, specify how many records to retrieve at a time.
- After retrieving each set of records, use the sort field value from the last record retrieved to retrieve the next set.

## Create Settings

| Field | value | notes |
| --- | --- | --- |
| Interface Type | Extract |   |
| Input Type | JSON | If using with another Omnistudio component such as an Omniscript, set the input as JSON. |
| Output Type | JSON |   |

## Extract Settings

Map the extracted object with the path in the JSON, and create a filter for the ID.

| Extraction Object | Extract Object Path | Filter |
| --- | --- | --- |
| Account | Account | Id = lastAccountId |

For **ORDER BY**, and enter `Id` as its value. Then, choose **LIMIT** and add a value of `2`.

## Mapping Settings

Map the input data to a JSON node so that an Omniscript (or other component) can access the data. To define a data transformation, you can add key-value pairs. This addition replaces the defined key with the value in the output.

| Extract JSON Path | JSON Output Path |
| --- | --- |
| account:Id | id |
| Account:Name | name |

## Extract Preview

In Preview, add lastAccountId as the key and a valid Salesforce Account object ID as the value, such as 0016100001OBpRi.

After you execute the sample Data Mapper in Preview, the first page of Account records is shown. From the second record in the response, copy the Id value, and paste it in the Value field in the Input Parameters pane, and execute the sample. The second page of Account records is retrieved