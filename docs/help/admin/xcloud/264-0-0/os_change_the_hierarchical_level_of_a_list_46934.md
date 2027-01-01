---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6787dcf9fecdb7b8477034c70cc6d48c009a0035e195b9eaeba02a318a84319
title: Change the Hierarchical Level of a List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_change_the_hierarchical_level_of_a_list_46934.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_change_the_hierarchical_level_of_a_list_46934.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d72328dc19e86a0f309780cd729569aae1ae03c1b72601350f7eba3897cb818
description: If a list is defined at the wrong level of a JSON node hierarchy, you can use an Omnistudio Data Mapper Transform to change the level at which the list is defined. This approach only works for a short list with a known number of items.
products:
  - Omnistudio
release: "264"
---
# Change the Hierarchical Level of a List

If a list is defined at the wrong level of a JSON node hierarchy, you can use an Omnistudio Data Mapper Transform to change the level at which the list is defined. This approach only works for a short list with a known number of items.

This example describes how to create a Data Mapper Transform that converts a list defined at `Contacts:Name` to a list defined at `Contacts`.

## Create Settings

| Field | value | notes |
| --- | --- | --- |
| Interface Type | Transform |   |
| Input Type | JSON | In this example, the input is provided as JSON and not pulled from another source. |
| Output Type | JSON |   |

## Transform Settings

In the Manage Input/Output Type window, use these values.

Input JSON

```json
{
    "Contacts": {
        "Name": [
            {
                "First": "John",
                "Last": "Doe"
            },
            {
                "First": "June",
                "Last": "Doe"
            }
        ]
    }
}
```

Expected JSON Ouput

```json
{
    "Contacts": {
        "Name": [
            {
                "First": "John",
                "Last": "Doe"
            },
            {
                "First": "June",
                "Last": "Doe"
            }
        ]
    }
}
```

Click **Quick Match**, and in the Quick Match dialog, click **Auto Match** and save.

To add list position indexes, edit the mappings.

| Field | value | notes |
| --- | --- | --- |
| Input JSON Path | `Contacts:Name|1:First` |   |
| Output JSON Path | `Contacts|1:Name:First` |   |

Click **Quick Match** again, click **Auto Match** and save. Edit the new mappings to add list position indexes.

| Field | value | notes |
| --- | --- | --- |
| Input JSON Path | `Contacts:Name|2:First` |   |
| Output JSON Path | `Contacts|2:Name:First` |   |

## Transformation Preview

In Preview, the input is similar to the sample JSON.

```json
{
    "Contacts": {
        "Name": [
            {
                "First": "John",
                "Last": "Doe"
            },
            {
                "First": "June",
                "Last": "Doe"
            }
        ]
    }
}
```

After you execute the sample Data Mapper in Preview, the input map is transformed into a list, as indicated by the square brackets.

```json
{
    "Contacts": [
        {
            "Name": {
                "First": "John",
                "Last": "Doe"
            }
        },
        {
            "Name": {
                "First": "June",
                "Last": "Doe"
            }
        }
    ]
}
```