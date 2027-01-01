---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85e50fe3d7c9e72afb90f29fcfa0d424688c6ac7d6ab822b988f3d01d75c069a
title: Make the Order Name and Opportunity fields Visible to Administrators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/make_the_order_name_and_opportunity_fields_visible_to_administrators.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.make_the_order_name_and_opportunity_fields_visible_to_administrators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f368ddecf6cb230218109fb883bed28b9af0e937ab25ca977e5b8400263a22f0
description: To deploy Industries CPQ in LWC, you must make the Order Name and Opportunity fields on the Order object visible to system administrators.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Make the Order Name and Opportunity fields Visible to Administrators

To deploy Industries CPQ in LWC, you must make the Order Name and Opportunity fields on the Order object visible to system administrators.

1. From Setup, open Object Manager.
2. From the objects list, open the Order object (with the Order API name).
3. Click **Fields & Relationships** for Order.
4. Find the Order Name field.
5. Click **View Field Accessibility**.
6. From the field accessibility list, select **Order Name**.
7. For a system administrator profile, click **Hidden** in the Master record type column.
8. On the Access Settings page, select **Visible** for the Profile and the Page Layout, and click **Save**.
9. Repeat these steps for the OpportunityId field.