---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13c98f10ee47e4afe33598dfd0c6769a6f3c464c12507bc0b49dbc473eb732b9
title: Grant Profile Access to Custom Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/add_a_connection_profile_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.add_a_connection_profile_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16e14e5ce9c8c71974070c7a20ed8b6af3b5e0cfe0d693d1ef6330193001f2c3
description: If your flow uses custom fields, grant field-level access so that users assigned to a profile can see the fields on their record pages.
products:
  - Cross Cloud
release: "264"
---
# Grant Profile Access to Custom Fields

If your flow uses custom fields, grant field-level access so that users assigned to a profile can see the fields on their record pages.

By setting field-level security for your custom fields, you make sure that users assigned to the selected profiles can see the fields on their record pages.

1. From the Suites Home page, select **Quick Settings** (gear icon) in the top-right corner.
2. Select **Open Advanced Setup**.
3. Select **Object Manager**.
4. Select the object that your custom field belongs to, such as Contact.
5. Select **Fields & Relationships**, and then select your custom field.
6. Select **Set Field-Level Security**.
7. For each profile that needs the field, select **Visible**.
    
    To make the field read-only for a profile, also select **Read-Only**.
8. Save your changes.