---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38f7b3da63766bd11fdb4eb75904df15da83117036ea76d1b9bcfa6d6b3e5529
title: Convert a Single Item to a List with One Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_convert_a_single_item_to_a_list_with_one_item_46799.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_convert_a_single_item_to_a_list_with_one_item_46799.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f93f88f509b3604d787ea17322fd76cff1fb89c5d63a089a10c1692145a0189f
description: Sometimes, a component requires input as a list, but the input isn’t a list. You can use the Output Data Type setting in an Omnistudio Data Mapper Transform to convert JSON data to a list. Use a formula to remove the second level of the hierarchy.
products:
  - Omnistudio
release: "264"
---
# Convert a Single Item to a List with One Item

Sometimes, a component requires input as a list, but the input isn’t a list. You can use the Output Data Type setting in an Omnistudio Data Mapper Transform to convert JSON data to a list. Use a formula to remove the second level of the hierarchy.

## Create Settings

| Field | value | notes |
| --- | --- | --- |
| Interface Type | Transform |   |
| Input Type | JSON | In this example, the input is provided as JSON and not pulled from another source. |
| Output Type | JSON |   |

## Transform Settings

| Field | value | notes |
| --- | --- | --- |
| Input JSON Path | Contact | You only need to create a mapping for the top-level node. |
| Output JSON Path | Contact |   |
| Output Data Type | List<Map> | The Apex key-value pair converts to a list. |

## Transformation Preview

In Preview, enter the sample JSON as input.

```json
{
        "Contact": {
        "Id": "0036100000423z8AAA",
        "FirstName": "Amy",
        "LastName": "Smith"
        }
}
```

After you execute the sample Data Mapper in Preview, the input map is transformed into a list, as indicated by the square brackets.

```json
{
      "Contacts": [
      {
      "LastName": "Smith",
      "FirstName": "Amy",
      "Id": "0036100000423z8AAA"
      }
      ]
}
```