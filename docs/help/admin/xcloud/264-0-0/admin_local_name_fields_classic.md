---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f729511a3af1b2a67f986efe9cba90787cf17b587290c7798bd356806a353b8
title: Add Local Name Fields to a Page Layout in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_local_name_fields_classic.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_local_name_fields_classic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5834c215edc52b5a0e5f3174528b305a602ab521b64b7cd4d293e713834d6770
description: By default, local name fields don’t appear in page layouts for accounts, contacts, or leads. To see a local name field on one of these pages, add it to the page layout and then make it visible using Field-Level Security settings.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Add Local Name Fields to a Page Layout in Salesforce Classic

By default, local name fields don’t appear in page layouts for accounts, contacts, or leads. To see a local name field on one of these pages, add it to the page layout and then make it visible using Field-Level Security settings.

1. From Setup, select **Customize**.
2. Select the object with the local name field.
3. Select **Page Layout** and click **Edit**.
4. Drag the local name field to the record section.
5. Click **Save**.
6. From Setup, select **Security Controls** and then select **Field Accessibility**.
7. Select the object with the local name field.
8. Select **View By Fields.**
9. Select the local name field and make it visible to your desired profiles.
10. Click **Save**.