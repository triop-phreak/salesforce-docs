---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3455ca1b57e103e5580108db37ab2cf4397356887a6c2feaa14c279c4c7779c1
title: Schedule a Segment Publish (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_schedule_reimagined_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_schedule_reimagined_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a02cc108a7e9dd78a6d91f20f40cc6e01f160b561a470364d098ec4153d8233
description: Set a publish schedule so your segment refreshes on its own at the times that you choose.
products:
  - Data 360
release: "264"
---
# Schedule a Segment Publish (Beta)

Set a publish schedule so your segment refreshes on its own at the times that you choose.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Reimagined Segment Builder is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

Add at least one filter on the **Define** tab. A schedule is optional. If you don’t turn it on, the segment is saved but doesn’t run on its own.

1. In the builder, open the **Schedule** tab.
    
    The page is titled Schedule Your Segment, and it tells you to choose a schedule that works with your activation target.
2. Under **Publish Schedule**, set **Schedule** to **On**.
    
    The schedule is off by default.
3. For **Frequency**, select **Daily**, **Weekly**, or **Monthly**.
4. Use **Run Every** and **Scheduled Days** to set how often the segment runs.
5. Set the **Start Date** and **Start Time**.
6. For End, select **No end date**, or select when the schedule stops.
7. Click **Save** to save the segment with its schedule.
    
    If you plan to send the segment’s members to an external destination, choose a schedule that works with that destination.

The segment publishes on the schedule that you set. To change the schedule later, open the segment, update the **Schedule** tab, and save again.

To send the segment’s members to a destination, create an activation target, an activation, and then activate the segment membership to that target. See [Activation and Activation Targets](https://help.salesforce.com/s/articleView?id=data.c360_a_activation.htm&release=264.0.0&type=5 "Activation is the process that publishes a segment to your activation platforms, allowing you to take action on that data. An activation target is used to store authentication and authorization information for a given activation platform, like Marketing Cloud Engagement or Meta.").