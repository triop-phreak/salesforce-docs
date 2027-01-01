---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0c526f655b5fd4cb09a27294638a32627f0553702c55a6c2f0291e02944f42c
title: Create a Permission Set for an Omnistudio Experience Cloud User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_an_omnistudio_permission_set_for_standard_experience_users_7203_std.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_omnistudio_permission_set_for_standard_experience_users_7203_std.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bbc213a70a22e6558ced1d67dfc6a487ab83a2e88a08dd9769f00b0f382a30e
description: Provision access for Experience Cloud users who need to interact with public-facing Omnistudio components.
products:
  - Omnistudio
release: "264"
---
# Create a Permission Set for an Omnistudio Experience Cloud User

Provision access for Experience Cloud users who need to interact with public-facing Omnistudio components.

1. From Setup, enter Perm in the Quick Find box, then select **Permission Sets**.
2. Click **New**.
3. For the Label, enter Omnistudio Exp Cloud User or any other label of your choice. By default the API Name is the same. Click **Save**.
4. Click **Object Settings** and select **Omni Processes** from the list.
5. Click **Edit** and in the Object Permissions section, select **Read** and **View All Fields**. The Read checkbox for Object Permissions is enabled by default. Leave it as is.
6. Save your changes.
7. Repeat these steps for these objects.
    
    - Omni Process Compilations
    - Omni Process Elements
    - Omni Data Transformations
    - Omni Data Transformation Items