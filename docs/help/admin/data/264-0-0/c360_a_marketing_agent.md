---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4b6a3775ae2f762a6f7715bb7537fd1e79b7abab134c5e31fac63b1ba07ad12
title: About the Data 360 Marketing Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_marketing_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_marketing_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a613d0dd091768a6e965e4f3e2d095c8abda51033a3156ec800144baee44ea08
description: The Data 360 Marketing Agent helps you with segmentation in Data 360. Describe what you want in natural language, and the agent works in the Agentforce panel to complete the request.
products:
  - Data 360
release: "264"
---
# About the Data 360 Marketing Agent

The Data 360 Marketing Agent helps you with segmentation in Data 360. Describe what you want in natural language, and the agent works in the Agentforce panel to complete the request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

The Data 360 Marketing Agent is available by default to all users who have the required permission set. To turn it off, go to the **Feature Manager** page in Setup and click **Disable** next to Data 360 Marketing Agent.

Open the agent from the Agentforce icon in the global header, and pin the Agentforce panel beside the page you’re working on. You describe what you want, the agent asks about anything it can’t work out from your data model, and you can answer by picking one of the options it offers or by replying in your own words.

The agent doesn’t replace the segmentation or activation canvases. It gets you to a result faster, and you review and complete the work in the canvas as you normally would.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note This feature is unavailable in Free and Trial organisations.

## Before You Begin

In Feature Manager, enable **Metadata Knowledge Graph and Semantic Enrichments**. The Data 360 Marketing Agent relies on it to return accurate results.

## Access the Agent

Go to the **Segments** page and click the Agentforce icon in the global header. The Agentforce panel opens. If the panel opens on a different agent, select **Data 360 Marketing Agent** from the menu next to the agent name.

## Choose a Mode

The agent works in two modes. Use one mode for the whole conversation. Don’t switch pages in the middle of a request, for example by opening a segment from the Segments page, or by leaving the canvas and going back to the list.

Create a segment (from a Data 360 page)

When you aren’t on the segment canvas, for example when you’re on the Segments page, the agent confirms the segment type and publish schedule, then creates a segment and generates a name and description for it. Your canvas doesn’t update as the agent works. The agent builds standard, nested, waterfall, and real-time segments, and filters can include calculated insights. The agent doesn’t support dynamic and DBT segments.

Add filters (from the segment canvas)

When a segment is open on the segment canvas, the agent adds new criteria alongside the filters already there. Filters can appear on the canvas as the agent works. Save the segment yourself; the agent doesn’t save. If the agent returns an **Add filters** button in the Agentforce panel, click it to apply the filters, then save.

Set a publish schedule while you create the segment. Choose a manual publish, a standard publish, or a rapid publish. A standard publish can run every 12 or 24 hours, weekly, or monthly. A rapid publish can run every 1 or 4 hours. See [Manage Data 360 Segment Schedules](https://help.salesforce.com/s/articleView?id=data.c360_a_manage_segment_schedules.htm&release=264.0.0&type=5 "The segment scheduling options provide you with granular control over segment publish frequency. You can schedule your segments to run at the frequency that best suits your needs.").

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)

Tip Work on the segment canvas whenever you can. Adding filters on the canvas gives you better feedback and lets you validate the segment as the agent builds it.

## What Influences Agent Behavior

Several things shape what the agent can build and what it asks you:

- Your data model, including object and field names. The agent searches the attribute library the same way you would.
- Match and reconciliation rules, which generate the derived relationships that determine which objects the agent can reach from your Segment On object. If no path exists, the agent tells you and offers a different attribute.
- Whether an attribute appears in the segment canvas at all. Attributes that identify a record or link two objects don’t. See [Segment Canvas](https://help.salesforce.com/s/articleView?id=data.c360_a_segment_canvas_interface.htm&release=264.0.0&type=5 "Use the segment canvas in Data 360 to select direct and related attributes to narrow down a created segment to your target audience.").
- The saved state of your segment. The agent reads the last saved version, not unsaved changes on your canvas. Save before asking the agent to work with the current criteria.
- The data space you’re working in.

## Sample Utterances

- Build a segment of customers in California who spent over $500 last quarter.
- Create a segment of women aged 30 to 50 who live in Chicago or Boston.
- Create a segment of loyalty members with at least three orders in the past year, but exclude anyone who unsubscribed.
- Add a filter for customers who visited the pricing page last week.
- Create a waterfall segment with the segments A, B, and C in the following order: C,A,B.
- Create a segment of unified individuals in California who purchased in the last 60 days, and publish it weekly every Tuesday at 12 PM.
- Create a rapid publish segment of customers who opened an email today, refreshing hourly Monday through Friday.
- Create a real-time segment of shoppers who added a product to their cart today and haven’t completed checkout.
- Make a segment of loyalty members who redeemed points this week, published every 4 hours starting December 3.
- Create a segment of loyalty members with no order in the past 90 days, and publish it on the last day of every month.

- **[Build a Segment by Describing It](https://help.salesforce.com/s/articleView?id=data.c360_a_marketing_agent_build_segment.htm&release=264.0.0&type=5)**  
    Describe the audience you want in plain language, and the Data 360 Marketing Agent works out the filter criteria and creates a segment for you. The agent builds standard, nested, waterfall, and real-time segments, and filters can include calculated insights.
- **[Add Filters to a Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_marketing_agent_add_filters.htm&release=264.0.0&type=5)**  
    With a segment open on the segment canvas, the Data 360 Marketing Agent adds filters to that segment instead of creating a new one. Work on the canvas whenever you can. The canvas gives you better feedback and lets you validate the segment as the agent builds it.
- **[Data 360 Marketing Agent Considerations and Troubleshooting](https://help.salesforce.com/s/articleView?id=data.c360_a_marketing_agent_considerations.htm&release=264.0.0&type=5)**  
    Review the limits of the Data 360 Marketing Agent, and fix common problems such as missing criteria, a delayed response, or an attribute the agent can’t reach.

#### See Also

- [_Salesforce Help_: Enable Data 360 Data Q&A Agent](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_data_qna_agent.htm&release=264.0.0&type=5 "Turn on the Data 360 Data Q&A Agent, Data Q&A Indexing and Semantic Enrichments features to start asking natural language questions about your data.")
- [_Salesforce Help_: Create a Standard Segment in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_segment.htm&release=264.0.0&type=5 "Create a standard segment based on a data model object and then publish the segment to activation targets.")
- [_Salesforce Help_: Segment Canvas](https://help.salesforce.com/s/articleView?id=data.c360_a_segment_canvas_interface.htm&release=264.0.0&type=5 "Use the segment canvas in Data 360 to select direct and related attributes to narrow down a created segment to your target audience.")