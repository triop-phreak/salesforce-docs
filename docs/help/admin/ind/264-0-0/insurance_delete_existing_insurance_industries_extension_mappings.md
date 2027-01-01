---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c2d6fc7af1b346538a697c4ef925052d4288600edfb31b9f489016c96e2262c
title: Delete Existing Insurance Industries Extension Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_delete_existing_insurance_industries_extension_mappings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_delete_existing_insurance_industries_extension_mappings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8345244c9914a0fc06e181a564ae9fa3817d85321e761fe85f8708b8ff00fd6c
description: Before you install new mappings, delete any existing Insurance Industries Extension mappings.
products:
  - Insurance
release: "264"
---
# Delete Existing Insurance Industries Extension Mappings

Before you install new mappings, delete any existing Insurance Industries Extension mappings.

1. From the App Launcher, open **Field Mapper**.
2. In **Source Object**, select **Quote<Quote>**.
3. In **Destination Object**, select **Insurance Policy<InsurancePolicy>**.
4. Click **Load Settings**.
5. Select all fields in the **Fields Map** section.
6. Click **Delete**.
7. Repeat steps 4-6 with **Insurance Policy<InsurancePolicy>** as the **Source Object** and **Quote<Quote>** as the **Destination Object**.