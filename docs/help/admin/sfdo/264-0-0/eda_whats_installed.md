---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 054d7dcd96be428897e577c2620ec1fbc1122f01a034eb3695ec15710ac1cc1d
title: What's Installed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_whats_installed.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_whats_installed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6a4b74c62c3a9170d52033ae81dbff4faa60fa0b7bb6ad71e96caa7e1df2940
description: Learn about the packages installed with EDA, and identify the components that you can modify.
products:
  - Education
release: "264"
---
# What's Installed

Learn about the packages installed with EDA, and identify the components that you can modify.

- **[What's Installed](https://help.salesforce.com/s/articleView?id=sfdo.eda_whats_installed.htm&release=264.0.0&type=5)**  
    When you install Education Data Architecture, you get:

## What's Installed

When you install Education Data Architecture, you get:

- A managed package that contains essential metadata and custom code. These components, such as objects and fields, can't be modified by your org. They're locked with limited edit access to allow the managed package to be upgraded later.
- An unmanaged package that contains metadata-like permission sets on standard objects and various record types. Except for the Administrative and Household Account record types, which the Education Data Architecture account model requires, System Administrators can modify or delete unmanaged package metadata.

For details about managed and unmanaged packages, see [Understanding Packages](https://help.salesforce.com/articleview?id=sharing_apps.htm) in Salesforce Help.