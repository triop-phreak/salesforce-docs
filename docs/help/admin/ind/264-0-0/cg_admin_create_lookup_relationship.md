---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98734d03c1356af28958c52196ec882e0299e459e0e8dee782ad01ef2df56bb1
title: Create a Lookup Relationship for Visit Waypoints (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_admin_create_lookup_relationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_admin_create_lookup_relationship.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8739d556ce8abe8ad3dd75ef6e0a01693f73459de5a036dddd1eac95501c5818
description: To relate the Maps Advanced Waypoint object to Visits via a lookup field, create a lookup relationship.
products:
  - Consumer Goods
release: "264"
---
# Create a Lookup Relationship for Visit Waypoints (Enhanced Model)

To relate the Maps Advanced Waypoint object to Visits via a lookup field, create a lookup relationship.

1. From Setup, n the Quick Find box, enter **Object Manager**, and then find and select **Visit Object**.
2. Click **Fields & Relationships**, and then click **New**.
3. Select **Lookup Relationship** as the data type, and then click **Next**.
4. In Related To, select **Maps Advanced Route Waypoint**, and then click **Next**.
5. Enter Maps Advanced Route Waypoint as the field label.
6. Enter WA\_AdvRouteWaypoint as the field name.
7. Click **Next**.
8. Choose the field level security, page layout, and custom related fields, and then save your changes.