---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b61978d0f2c6081eb9e6fd5782d31fb3feb3fb6160dfc5616387aefdb0894316
title: Masking Options Supported for Object Field Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_and_seed_masking_options_to_field_type_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_masking_options_to_field_type_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f983edb7a5139f43cc4d0f517c7a1eeb981f5f9f372fd1a2c715b99f90e945d
description: Check which masking options (Mask With) Data Mask & Seed supports for each object field type. For some object field types, the Random masking option doesn't support a user-defined value range. Pre-Defined Library is a category of masking options that includes masking options like Account Name, City, Country, Last Name, Postal Code, State and Street.
products:
  - Salesforce Platform
release: "264"
---
# Masking Options Supported for Object Field Types

Check which masking options (Mask With) Data Mask & Seed supports for each object field type. For some object field types, the Random masking option doesn't support a user-defined value range. Pre-Defined Library is a category of masking options that includes masking options like Account Name, City, Country, Last Name, Postal Code, State and Street.

     
| Object Field Type | Random | Custom Library | Pre-defined Library | Pattern | Clear |
| --- | --- | --- | --- | --- | --- |
| Address | Supported (no user-defined value range) | Supported | Supported | Supported | Supported |
| Auto Number |   |   |   |   |   |
| Checkbox | Supported |   |   |   | Supported |
| Currency | Supported |   |   |   | Supported |
| Date | Supported |   |   |   | Supported |
| Date/Time | Supported |   |   |   | Supported |
| Email | Supported (no user-defined value range) | Supported | Supported | Supported | Supported |
| External Lookup Relationship |   |   |   |   |   |
| Formula |   |   |   |   |   |
| Geolocation | Supported |   |   |   | Supported |
| Lookup Relationship |   |   |   |   |   |
| Number | Supported |   |   |   | Supported |
| Percent | Supported |   |   |   | Supported |
| Phone | Supported (no user-defined value range) |   | Supported |   | Supported |
| Picklist |   |   |   |   |   |
| Picklist (Multi-Select) |   |   |   |   |   |
| Roll-Up Summary |   |   |   |   |   |
| Text | Supported (no user-defined value range) | Supported | Supported | Supported | Supported |
| Text (Encrypted) | Supported (no user-defined value range) | Supported | Supported | Supported | Supported |
| Text Area | Supported (no user-defined value range) | Supported |   |   | Supported |
| Text Area (Long) | Supported (no user-defined value range) | Supported |   |   | Supported |
| Text Area (Rich) | Supported (no user-defined value range) | Supported |   |   | Supported |
| Time | Supported (no user-defined value range) |   |   |   | Supported |
| URL | Supported (no user-defined value range) |   |   |   | Supported |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note Except where stated for an object field type (no user-defined value range), the **Random** masking option prompts you to define a value range for the object field type. Data Mask & Seed randomly selects a masking value from that range.

#### See Also

- [Create a Masking Policy](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_creating_masking_policy.htm&release=264.0.0&type=5 "Here’s how to create an initial masking policy to begin addressing your masking use case needs.")
- [Data Mask & Seed Policies Tab](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_policies_tab.htm&release=264.0.0&type=5 "Use the Policies tab to create, view, edit, and delete masking policies for your org.")