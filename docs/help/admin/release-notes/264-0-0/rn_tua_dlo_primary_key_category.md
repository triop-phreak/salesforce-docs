---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c599c5c3cd9ffb24469c58208537e6de503be166c79a9ae46bad64e372b95cb0
title: Set the Right Primary Key and Category for a Data Lake Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tua_dlo_primary_key_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_dlo_primary_key_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad11f517fd5aa0bc3ccf93a585125444a0d04da0a3edf3051fe97ab173c793bf
description: Review and update the primary key and category when you create a data lake object (DLO) from a data connection. For source objects with defined primary keys, the key auto-populates and is read-only. For source objects without a primary key, a default is provided that you can modify. The category defaults to Other, and you can change it to fit your data.
products:
  - Cross Cloud
release: "264"
---
# Set the Right Primary Key and Category for a Data Lake Object

Review and update the primary key and category when you create a data lake object (DLO) from a data connection. For source objects with defined primary keys, the key auto-populates and is read-only. For source objects without a primary key, a default is provided that you can modify. The category defaults to Other, and you can change it to fit your data.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** Select the connection, and then click **Create DLO**. Edit the metadata and primary key, click **Update Metadata**, and then create the DLO.

![DLO Primary Key and Category](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/analytics/rn_tua_primary_key_category.png)

#### See Also

- [Salesforce Help: Set a Primary Key and Category for a Data Lake Object](https://help.salesforce.com/s/articleView?id=analytics.tua_data_dlo_primary_key_category.htm&language=en_US)