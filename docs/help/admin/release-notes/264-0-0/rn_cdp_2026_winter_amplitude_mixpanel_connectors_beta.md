---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc6dafcc8bba8ece3f648c01ee5aaeb8183945c65e987df420171d3b7ed223f3
title: Ingest Amplitude and Mixpanel Data into Data 360 (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_winter_amplitude_mixpanel_connectors_beta.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_winter_amplitude_mixpanel_connectors_beta.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31ca6242ee07507c6e34d3f34523e61010843eabda4cb252738c103782cd0cf0
description: Ingest event-based product analytics data from Amplitude and Mixpanel into Data 360. Track how people interact with your web or mobile product, identify where drop-offs occur, and measure retention. Map the resulting data lake objects to the Customer 360 Data Model to use product usage data across segments, calculated insights, experiments, and AI queries.
products:
  - Cross Cloud
release: "264"
---
# Ingest Amplitude and Mixpanel Data into Data 360 (Beta)

Ingest event-based product analytics data from Amplitude and Mixpanel into Data 360. Track how people interact with your web or mobile product, identify where drop-offs occur, and measure retention. Map the resulting data lake objects to the Customer 360 Data Model to use product usage data across segments, calculated insights, experiments, and AI queries.

**Where:** This feature applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions. This feature isn't available in Government Cloud.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note

The Amplitude and Mixpanel connectors are a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement, if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**When:** This feature is available in December 2026.

**How:** In **Feature Manager**, turn on the Amplitude or Mixpanel connector. In Data Cloud, create a source connection for Amplitude or Mixpanel. Then, on the **Data Streams** tab, click **New**. Under **Other Sources**, select the **Amplitude** or **Mixpanel** tile. Then select the connection that you want to use and create a data stream.

#### See Also

- [_Salesforce Developers_: Amplitude Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-amplitude-connector.html)
- [_Salesforce Developers_: Mixpanel Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-mixpanel-connector.html)
- [_Salesforce Help_: Enable Data 360 Features](https://help.salesforce.com/s/articleView?id=data.c360_a_feature_manager.htm&type=5&language=en_US)