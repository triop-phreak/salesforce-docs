---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46d76dd57f825a9900d9bbd89bd4a8c71a95ccb3b0158e03c0ff16d9d66ff626
title: Create a Custom Data Model Object from an Existing Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_custom_dmo_from_existing.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_custom_dmo_from_existing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd89dca51376ddcacdc4717365f54979b59cfd5d159891be16d478ea12c1157a
description: Use a custom data model object (DMO) to store information that is unique to your business. You can create a DMO by copying an existing standard or custom DMO.
products:
  - Data 360
release: "264"
---
# Create a Custom Data Model Object from an Existing Data Model Object

Use a custom data model object (DMO) to store information that is unique to your business. You can create a DMO by copying an existing standard or custom DMO.

1. On the Data Model tab, click **New**.
2. Click **From Existing**.
3. Click the tab for the type of DMO that you want to copy, either standard or custom.
4. Select the DMO.
5. To view the DMO’s fields, click the dropdown next to its name.
6. Click **Next**.
7. Enter the details for Object Label, Category, and Object Description. The Object API Name is auto-filled.
    
    The Object API Name must be unique across standard and custom DMOs, excluding the ssot\_\_ prefix.
8. Review the field attributes.
9. Click **Save**.

You can now use your custom DMO.