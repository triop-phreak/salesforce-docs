---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea6e934f7524dc92b5856f1e8cc3d4a170939343a367976e36e1c3c5163b7647
title: Grant Object Field Access for Short Cycle Work
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_grant_object_field_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_grant_object_field_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2066f5b31717471dd12d7e110edb7c50a2e423537c3b0e8af2a7764d44d70e7
description: Grant the system administrator access to the Active field in the Attribute Definition object, and the Use enhanced scheduling and optimization field in the Service Territory object.
products:
  - Energy and Utilities
release: "264"
---
# Grant Object Field Access for Short Cycle Work

Grant the system administrator access to the Active field in the Attribute Definition object, and the Use enhanced scheduling and optimization field in the Service Territory object.

1. From Setup, click **Object Manager**.
2. Edit the Active field in the Attribute Definition object.
    1. In the Quick Find box, enter Attribute Definition, and then click **Attribute Definition**.
    2. Click **Fields & Relationships**.
    3. In the Quick Find box, enter Active, and then click **Active**.
    4. Click **Set Field-Level Security**.
    5. For the System Administrator profile, select **Visible** and **Read-Only**.
    6. Save your changes.
3. Similarly, edit the **Use enhanced scheduling and optimization** field in the Service Territory object.