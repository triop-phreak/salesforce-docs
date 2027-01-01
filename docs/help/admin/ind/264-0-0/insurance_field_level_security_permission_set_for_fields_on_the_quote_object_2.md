---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1c9937cf56b380c7a43508905efbff6b1ba55ebbe528383ff2438d330cb0a13
title: Field-Level Security Permission Set for Fields on the Quote Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_field_level_security_permission_set_for_fields_on_the_quote_object_2.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_field_level_security_permission_set_for_fields_on_the_quote_object_2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9e9c45b3d3ffea537977a53ba9344a3ab23cb974aa162096e2eaca53a62fc90
description: Provide your users with access to specific fields on the Quote object by creating a permission set.
products:
  - Insurance
release: "264"
---
# Field-Level Security Permission Set for Fields on the Quote Object

Provide your users with access to specific fields on the Quote object by creating a permission set.

Add the Quote object and certain fields to a permission set, then assign that permission set to users. Use these steps to add access to all of the fields listed in the table below to a permission set.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Click **New**.
3. Enter a **Name** and **API Name** for your permission set.
4. Click **Save**.
5. Ins the **Apps** section, click **Object Settings**.
6. Click the **Quotes** object.
7. Click **Edit**.
8. In **Object Permissions**, enable **Read**, **Create**, **Edit** , and **Delete**.
9. In **Field Permissions**, enable **Read Access** and **Edit Access** for:
    
    - **Additional To**
    - **Contact Name**
    - **Discount**
    - **Email**
    - **Phone**
10. Click **Save**.

You can now assign this permission set to your users.

Decide which users need access to these objects and fields, then assign the permission set to a [single user](https://help.salesforce.com/articleview?id=platform.perm_sets_assigning.htm&type=5), or [multiple users](https://help.salesforce.com/articleview?id=platform.perm_sets_mass_assign.htm&type=5).