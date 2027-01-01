---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 209067e7521d031ca069714b0a0fdbb280a6db24f705aeec3947d0f8d000eb0e
title: What's Installed with K-12 Architecture Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/k12_whats_installed.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.k12_whats_installed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c8c1bd0d1939c5efd6f2c9e07a92af037b75424a3bcfa676c7d04ea1b93da72
description: Learn about the packages installed with K-12 Architecture Kit, and identify the components that you can modify.
products:
  - Education
release: "264"
---
# What's Installed with K-12 Architecture Kit

Learn about the packages installed with K-12 Architecture Kit, and identify the components that you can modify.

- **[What's Installed](https://help.salesforce.com/s/articleView?id=sfdo.k12_whats_installed.htm&release=264.0.0&type=5)**  
    When you install K-12 Architecture Kit, you get:

## What's Installed

When you install K-12 Architecture Kit, you get:

- A managed package that contains essential metadata and custom code. These components, such as objects and fields, can't be modified by your org. They're locked with limited edit access to allow the managed package to be upgraded later.
- An unmanaged package that contains metadata-like permission sets on standard objects and various record types. Except for the Administrative and Household Account record types, which the K-12 Architecture Kit account model requires, System Administrators can modify or delete unmanaged package metadata.

For details about managed and unmanaged packages, see [Understanding Packages](https://help.salesforce.com/articleview?id=sharing_apps.htm) in Salesforce Help.