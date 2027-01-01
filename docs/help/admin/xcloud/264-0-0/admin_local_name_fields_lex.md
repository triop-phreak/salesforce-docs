---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd7ee55546c96030b405abff8b11f707b55e67e656c25dc46f9b555bb509a88a
title: Add Local Name Fields to a Page Layout in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_local_name_fields_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_local_name_fields_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 827db203affabc9cc1522bda08dde2c131a3387a0d2b376fb7456e6eb7c6d687
description: By default, local name fields don’t appear in page layouts for accounts, contacts, or leads. To see a local name field on one of these pages, add it to the page layout and then make it visible using Field-Level Security settings.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Add Local Name Fields to a Page Layout in Lightning Experience

By default, local name fields don’t appear in page layouts for accounts, contacts, or leads. To see a local name field on one of these pages, add it to the page layout and then make it visible using Field-Level Security settings.

1. From Setup, select **Object Manager**.
2. Select the object with the local name field.
3. Select **Page Layout** and click the page layout to edit it.
4. Drag the local name field to the record section.
5. Click **Save**.
6. From Setup, select **Home**, then **Security**, and then select **Field Accessibility**.
7. Select the object with the local name field.
8. Select **View By Fields.**
9. Select the local name field and make it visible to your desired profiles.
10. Click **Save**.