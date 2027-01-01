---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 884597b63f0d4ccc5f6a5fde36539abaf02bcd328a8ad1c5b4534a1daf60407f
title: Create a Tag in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_a_tag.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_tag.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ec4aabd4278e5ab0e2d81fdd30222e467564b29f600b3a6ff0b744e1dd9e63d
description: Tags are essential for organizing, classifying, and managing data at scale. They act as metadata labels that describe the content, sensitivity, usage, or purpose of a data object or field. Tags can have one parent and multiple child tags, but they don't support more than one level of hierarchy.
products:
  - Data 360
release: "264"
---
# Create a Tag in Data 360

Tags are essential for organizing, classifying, and managing data at scale. They act as metadata labels that describe the content, sensitivity, usage, or purpose of a data object or field. Tags can have one parent and multiple child tags, but they don't support more than one level of hierarchy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

 
| User permission needed |   |
| --- | --- |
| To create a tag | Data Cloud Architect permission set |

1. In Data Cloud, go to the Data Governance tab.
2. Click **New** and enter a unique tag name and an optional description.
    
    Except for periods, all other characters and spaces are allowed in tag names.. The tag API name is auto-filled based on your tag name. You can change the API name.
3. Select the tag’s source taxonomy.
    
    By default, the source taxonomy is the custom tag taxonomy.
4. (Optional) Select a tag parent.
    
    If you select a tag parent, you can’t change the tag’s source taxonomy.
5. Click **Next**.
6. (Optional) Assign the tag one or more classifications.
7. Click **Save**.