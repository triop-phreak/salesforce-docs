---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf9062e42724062321ed537bd77ec26d7fe97c95d08d315eb04cbf19e910f1a2
title: Update Share Settings for External Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_sharing_settings_for_external_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_sharing_settings_for_external_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22297e1271ec05d1e018992bb34e883cc518fb34d9a73c0364fe85e5317c64b1
description: Adjust the Organization-Wide Defaults to provide read-only access to essential energy and utility objects for external users.
products:
  - Energy and Utilities
release: "264"
---
# Update Share Settings for External Users

Adjust the Organization-Wide Defaults to provide read-only access to essential energy and utility objects for external users.

1. From Setup, in the Quick Find box, enter Sharing Settings, and select **Sharing Settings**.
2. In the Organization-Wide Defaults section, click **Edit**.
3. Set the **Default External Access** to **Read Only** for the following objects:
    
    - Attribute Definition
    - Attribute Picklist
    - Attribute Category
    - Attribute Category Attribute
    - Billing Account
    - Catalog
    - Decision Matrix
    - Energy Service Agreement
    - Expression Set
    - Location
    - Product
    - Product Classification
    - Product Classification Attribute
    - Product Component Group.
    - Product Attribute Definition (ensure this is set for both internal and external users).
    - Service Point
    - Unit of Measure
4. Save your changes.