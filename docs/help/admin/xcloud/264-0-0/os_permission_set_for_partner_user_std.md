---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc32d5566abe32955c23fc1615f505d154c02ccea00af4b73c044bac1fca5160
title: Create a Permission Set for an Omnistudio Partner User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_permission_set_for_partner_user_std.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_permission_set_for_partner_user_std.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 238835f0f5594f6ead705360f423b85c8a67b760d4c42c872287fecd7724bc86
description: Provision access for partner users who need to interact with Omnistudio components.
products:
  - Omnistudio
release: "264"
---
# Create a Permission Set for an Omnistudio Partner User

Provision access for partner users who need to interact with Omnistudio components.

1. From Setup, enter Perm in the Quick Find box, then select **Permission Sets**.
2. Click **New**.
3. For the Label, enter Omnistudio Partner User or any other label of your choice. By default the API Name is the same. Click **Save**.
4. Click **Object Settings** and select **Omni Processes** from the list.
5. Click **Edit** and in the Object Permissions section, select **Read** and **View All Fields**.
6. Save your changes.
7. Repeat these steps for the following objects:
    
    - Omni Process Compilations
    - Omni Process Elements
    - Omniscript Saved Sessions