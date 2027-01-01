---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e20733681fb2741f657c7d9be2c5b73ad90df2c620d9edbd5e5a9ded15327f1c
title: Configure Existing Objects for Grouping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_existing_objects_for_grouping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_existing_objects_for_grouping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f418359f73c16efb647b0cf8c92f5bcf7213d40f12904735cec00ef53f4266ce
description: By default, only Service Point objects are fully configured for use on the group page. You can include Service Accounts, Premises, or Subscribers by activating them. Including other objects requires more configuration.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Existing Objects for Grouping

By default, only Service Point objects are fully configured for use on the group page. You can include Service Accounts, Premises, or Subscribers by activating them. Including other objects requires more configuration.

This task does not apply to the Fall '19 and Winter '20 releases.

To activate the Service Account, Premises, or Subscriber grouping objects:

1. Go to Setup.
2. In the Quick Find box, type meta, and click **Custom Metadata Types**.
3. Next to CPQ Group Member Type, click **Manage Records**.
4. Next to the object type you want to activate, click **Edit**.
5. Click the **Active** check box.
6. To determine the position of the object's tab on the group page, change the **Display Sequence** value.
    
    By default, Service Point has a **Display Sequence** value of 1.
7. Click **Save**.