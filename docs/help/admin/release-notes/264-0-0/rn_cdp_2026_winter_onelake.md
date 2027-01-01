---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91a21555bee17671dd0aea2c3bdefc086330df9d5eac67e16c6d50633c8eeb7b
title: Share Data 360 Objects with Microsoft OneLake (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_onelake.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_onelake.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8abb440d42fb8e7234fc4171e03e7fd926a57df89f48db5d8608ff492a6e6c21
description: Share Data 360 objects with Microsoft OneLake and query those objects in Microsoft OneLake while Data 360 remains the source. Zero-copy sharing keeps the data in Data 360 instead of copying the data into OneLake.
products:
  - Cross Cloud
release: "264"
---
# Share Data 360 Objects with Microsoft OneLake (Beta)

Share Data 360 objects with Microsoft OneLake and query those objects in Microsoft OneLake while Data 360 remains the source. Zero-copy sharing keeps the data in Data 360 instead of copying the data into OneLake.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Microsoft OneLake data sharing is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

During beta, views aren’t supported. Shared Data 360 objects are available in Microsoft OneLake as tables. Salesforce filters aren’t applied, hence all rows are available in Microsoft OneLake.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This functionality is available starting in November 2026.

**How:** To enable the feature, go to **Data Cloud Setup**. In the Quick Find box, type Feature Manager and select it. Click Enable next to **Data Share for OneLake (Beta)**. You can disable the feature at any time.

#### See Also

- [_Salesforce Help_: Share Data with Microsoft OneLake (Beta)](https://help.salesforce.com/s/articleView?id=data.c360_a_share_data_with_onelake.htm&type=5&language=en_US)
- [_Salesforce Help_: Create a Data Share Target to Connect with Microsoft OneLake (Beta)](https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_share_target_onelake.htm&type=5&language=en_US)