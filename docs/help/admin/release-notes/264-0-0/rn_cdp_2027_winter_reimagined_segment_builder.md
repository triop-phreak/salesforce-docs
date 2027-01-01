---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48789334b7df1a8641b6248b4fe44b75aaf76596cecaf81d0df7a6512045fd84
title: Build Segments Faster with the Reimagined Segment Builder (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_reimagined_segment_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_reimagined_segment_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce31463f40287ad79a7f7e8b71ad5a867dafa66a8e22b2dc5d3d6700956b2f8d
description: Build audiences with a modern, easy-to-use segment builder that runs alongside the original builder in Data 360. Find attributes by business intent with shortcuts and search, read filters in simple language, and keep your include and exclude logic on one canvas. Choose which builder to use each time you start a new segment, so you can adopt the new experience at your own pace.
products:
  - Cross Cloud
release: "264"
---
# Build Segments Faster with the Reimagined Segment Builder (Beta)

Build audiences with a modern, easy-to-use segment builder that runs alongside the original builder in Data 360. Find attributes by business intent with shortcuts and search, read filters in simple language, and keep your include and exclude logic on one canvas. Choose which builder to use each time you start a new segment, so you can adopt the new experience at your own pace.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Reimagined Segment Builder is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available on a rolling basis starting in December 2026.

**Why:** Segmentation becomes a self-service task for marketers. Filters read in simple language, such as Loyalty Tier Is Equal To Gold, so it's clear who qualifies. Include and exclude criteria stay on one canvas, AND and OR groups are color-coded, and you can reorder filters. Related record conditions appear in a container that shows the count on the card, so you can see at a glance how related records qualify a profile.

**How:** To enable the feature, go to **Data Cloud Setup**. In the Quick Find box, type Feature Manager and select it. Click Enable next to **Reimagined Segment Builder (Beta)**. You can't disable the feature after it's enabled. After enabling the feature, on the Segments page, click **New**. Select **Use the Reimagined Builder**, and then click **Next**. In Segment Setup, enter a name, select a data space and the object to segment on, choose a time range, and select **Create a Standard Segment**. Click **Build Segment**. Add filters on the **Define** tab, save, and set a publish schedule on the **Schedule** tab. Segments you build in the reimagined builder work with your existing activation flow.

#### See Also

- [_Salesforce Help_: Create a Standard Segment in the Reimagined Builder](https://help.salesforce.com/s/articleView?id=data.c360_a_create_standard_segment_reimagined.htm&type=5&language=en_US)
- [_Salesforce Help_: Reimagined Segment Builder](https://help.salesforce.com/s/articleView?id=data.c360_a_reimagined_segment_builder.htm&type=5&language=en_US)