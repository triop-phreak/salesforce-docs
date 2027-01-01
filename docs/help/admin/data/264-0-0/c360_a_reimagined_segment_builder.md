---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5b375b4a21e586672b68eda1c96977237468d367b59a2a8b0ed77bfc746de5f
title: Reimagined Segment Builder (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_reimagined_segment_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_reimagined_segment_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ebdebe03cd32cbdd6ca824a549309834462f9961310299c63f2b790147082b8
description: Build a standard segment in an easy-to-use builder. Add filters from shortcuts, fields from your data, another segment, or a score or metric (calculated insight), and keep your include and exclude criteria on one canvas.
products:
  - Data 360
release: "264"
---
# Reimagined Segment Builder (Beta)

Build a standard segment in an easy-to-use builder. Add filters from shortcuts, fields from your data, another segment, or a score or metric (calculated insight), and keep your include and exclude criteria on one canvas.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Reimagined Segment Builder is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

When you create a segment, choose the original builder for the familiar experience or the reimagined builder for a modern, easy-to-use interface. The segment stays in the builder you chose when you created it.

The reimagined builder supports standard segments. To create a waterfall, real-time, or dynamic segment, use the original builder.

## Capabilities of the Reimagined Builder

- Shortcuts surface frequently used attributes. Other sources cover fields from your data, another segment, or a score or metric.
- Search narrows the attribute list as you describe what you're looking for.
- Include and exclude criteria stay on one canvas, so both can be added without switching screens.
- Each filter reads as the attribute, the operator, and the value, such as Loyalty Tier Is Equal To Gold. With AND, a profile matches every filter. With OR, a profile matches any filter.
- Related records appear in a container that shows the count, such as at least 1, and lists each condition.
- Filters can sit in their own AND or OR group and can be reordered.

## Familiar Tasks and Settings

You still choose a data space, the object that you segment on, and a time range. You still save the segment and can set a publish schedule. To send a segment’s members to a destination, create an activation target, an activation, and then activate the segment membership to that target. See [Activation and Activation Targets](https://help.salesforce.com/s/articleView?id=data.c360_a_activation.htm&release=264.0.0&type=5 "Activation is the process that publishes a segment to your activation platforms, allowing you to take action on that data. An activation target is used to store authentication and authorization information for a given activation platform, like Marketing Cloud Engagement or Meta.").

- **[Create a Standard Segment in the Reimagined Builder (Beta)](https://help.salesforce.com/s/articleView?id=data.c360_a_create_standard_segment_reimagined.htm&release=264.0.0&type=5)**  
    Create a standard segment so that you can define who to include and exclude on one canvas.
- **[Filter Related Records in a Segment (Beta)](https://help.salesforce.com/s/articleView?id=data.c360_a_filter_related_records_reimagined_segment.htm&release=264.0.0&type=5)**  
    Narrow a segment with records related to the object you segment on, such as email engagement.
- **[Schedule a Segment Publish (Beta)](https://help.salesforce.com/s/articleView?id=data.c360_a_schedule_reimagined_segment.htm&release=264.0.0&type=5)**  
    Set a publish schedule so your segment refreshes on its own at the times that you choose.
- **[Use Case: Create and Schedule a Segment (Beta)](https://help.salesforce.com/s/articleView?id=data.c360_a_reimagined_segment_use_case.htm&release=264.0.0&type=5)**  
    You want people who are over 18 and who either have a Gold loyalty tier or clicked an email with Winter in the subject. People who must not be contacted stay out of the segment. You want the segment to publish every Monday.