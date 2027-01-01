---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed06053676856c8ec64d8aee90d57344067749d86162c4a7037a678e4785c16b
title: Build a Segment by Describing It
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_marketing_agent_build_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_marketing_agent_build_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9055181cfc3ca8742f4a6d0c9c76e371a54c8ac727e5e9eb8bed3b8a0f7c0688
description: Describe the audience you want in plain language, and the Data 360 Marketing Agent works out the filter criteria and creates a segment for you. The agent builds standard, nested, waterfall, and real-time segments, and filters can include calculated insights.
products:
  - Data 360
release: "264"
---
# Build a Segment by Describing It

Describe the audience you want in plain language, and the Data 360 Marketing Agent works out the filter criteria and creates a segment for you. The agent builds standard, nested, waterfall, and real-time segments, and filters can include calculated insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d190062e69">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190062e69 ">To create a segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190062e69 ">
              <p>Any one of these permission sets:</p><a name="c360_a_marketing_agent_build_segment__ul_perm_mktg_agent_build"><!-- --></a>
              <ul id="c360_a_marketing_agent_build_segment__ul_perm_mktg_agent_build">
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Use this task when you aren’t on the segment canvas. To add filters to a segment you already have open, see [Add Filters to a Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_marketing_agent_add_filters.htm&release=264.0.0&type=5 "With a segment open on the segment canvas, the Data 360 Marketing Agent adds filters to that segment instead of creating a new one. Work on the canvas whenever you can. The canvas gives you better feedback and lets you validate the segment as the agent builds it.").

1. Go to the **Segments** page and click the Agentforce icon in the global header.
    
    If the panel opens on a different agent, select **Data 360 Marketing Agent** from the menu next to the agent name. Stay on this page for the rest of the conversation. Don’t open a segment on the canvas in the middle of the request.
2. Describe the audience you want, including the conditions, how they combine, and anyone you want to leave out.
    
    For example: Create a segment of loyalty members with at least three orders in the past year, but exclude anyone who unsubscribed.
    
    You don’t need to name objects or fields, but naming the object directly saves the agent a question. Include any counts or totals you have in mind. If you say at least three orders, the agent uses three rather than asking.
3. Choose the segment type and publish schedule.
    
    The agent asks this first, before anything about your audience. It proposes a segment that you publish manually, and offers two scheduled alternatives: a schedule of every 12 or 24 hours, or rapid refresh of every 1 or 4 hours.
    
    Choose a standard segment, a waterfall segment, or a real-time segment. A waterfall segment includes each profile only in the highest-priority segment they qualify for, and rapid publish isn’t available for it. A real-time segment completes on demand, and you can’t publish it manually. See [Create a Waterfall Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_waterfall_segment.htm&release=264.0.0&type=5 "If you’re running a campaign with multiple offers, use a waterfall segment to process a list of existing segments in a priority order. The primary goal is to ensure that an individual who qualifies for more than one segment is placed only into the highest-priority segment they match. This creates a series of mutually exclusive audiences, which is ideal for campaigns where you want to send customers only one, most-relevant offer.") and [Create a Real-Time Segment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_realtime_segment.htm&release=264.0.0&type=5 "Create a real-time segment that completes on demand in milliseconds. To make the segment available in your real-time data graph, add the Segment ID and Timestamp fields from the segment membership DMO object to the real-time data graph. You can’t use a real-time segment with exclusion criteria and nested batch segments. You also can't use segment counts and manual publish with a real-time segment.").
    
    For the publish schedule, you can also set the additional schedules in [Manage Data 360 Segment Schedules](https://help.salesforce.com/s/articleView?id=data.c360_a_manage_segment_schedules.htm&release=264.0.0&type=5 "The segment scheduling options provide you with granular control over segment publish frequency. You can schedule your segments to run at the frequency that best suits your needs."), including a weekly or monthly standard publish.
4. Answer the agent’s questions as they come up.
    
    When the agent needs to resolve several attributes or values, it asks about up to three at a time, as a numbered list, so you can answer them all in one reply.
    
    - If a phrase in your request could match more than one attribute, the agent lists the candidates and asks which one you mean, because your data model has several attributes that fit the description. Answer with something like: Use the loyalty tier field, not the membership status one. To learn more about an attribute, ask the Data 360 Data Q&A Agent.
    - If none of the attributes the agent offers is the one you meant, describe the attribute you actually want. The agent needs the right attribute before it can continue, and it rebuilds from your answer. Answer with something like: Neither of those, I mean their lifetime purchase total.
    - If more than one object could be your Segment On object, the agent lists the candidates and asks you to choose, because the population depends on which object the segment is built on. Answer with the object name, such as: Individual.
    - If your request could be grouped more than one way, the agent shows the possible groupings and asks you to confirm, because how the conditions group changes the population. Answer with the grouping you want.
    - If a value is missing or described loosely and can’t be inferred from your data, the agent asks for it, because guessing would silently change your population. Counts and totals for aggregations are always asked. Answer with an exact date range. For example: December 12, 2025, to August 20, 2026.
    - If an attribute lives on a related object, the agent asks which related records to count, because the condition has to be expressed against the object you’re segmenting on. Answer with something like: Count orders.
    
    Each option the agent offers names the attribute, its object, and where the object sits relative to your Segment On object. For example, Gender Identity (Individual), directly on the Individual record is a direct attribute, and Gender (AccountContact), on the related Account Contact record is a related attribute. See [Segment Canvas](https://help.salesforce.com/s/articleView?id=data.c360_a_segment_canvas_interface.htm&release=264.0.0&type=5 "Use the segment canvas in Data 360 to select direct and related attributes to narrow down a created segment to your target audience.").
    
    If an attribute you name can’t be reached from your Segment On object, the agent tells you and offers a different attribute. Whether a path exists depends on the derived relationships your match and reconciliation rules generate.
    
    If you correct an attribute after the agent has already used it, the agent rebuilds from your new answer. You don’t need to start the conversation over.
5. Review the criteria in the segment canvas before you publish or activate.

The agent generates a name and description for the segment, keeping the name to 60 characters or fewer. In testing, a number was appended to keep the name unique, so the saved name won’t always match the name the agent quotes in the conversation. You can also name the segment yourself, as in Save this as a new segment called High Value West Coast.

**Review What the Agent Built**

Open the segment on the segment canvas and check the criteria before you publish or activate.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important Don’t rely on the summary in the conversation. The agent describes what it built in prose, and that description can omit part of your request. Check the canvas. Click **Preview** to verify the fields, operators, values, and exclusion criteria.

Check these in particular:

- Every condition you asked for is present. A request can be matched to an existing calculated insight that satisfies part of it, leaving the rest out. For example, a request for customers who spent over $500 last quarter can produce a spend filter with no date filter at all. The agent can also skip data model objects (DMOs) or calculated insights that aren’t mapped or that don’t appear in the attribute library, and continue with the filters it can create. Confirm that nothing you asked for is missing.
- Values the agent inferred. The agent fills in values you left out or described loosely. Check the date range it resolved a phrase like last quarter to.
- The operator on each condition. The agent assigns an operator and a value without asking. See [Segmentation Operators in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_datatype_expression_operators.htm&release=264.0.0&type=5 "For each attribute dragged to the segment canvas from the attribute library, select an operator to modify it and limit records that are selected. The operators that are available depend on the data type of the attribute.").
- Exclusions. Anything you asked to leave out should appear in the **Exclude** tab, not as a regular filter in **Include**.

Click **Preview** to check the audience itself, and **Calculate population** to get counts for individual filters and containers. See [Segment Canvas](https://help.salesforce.com/s/articleView?id=data.c360_a_segment_canvas_interface.htm&release=264.0.0&type=5 "Use the segment canvas in Data 360 to select direct and related attributes to narrow down a created segment to your target audience.").

**Refine the Segment**

Keep going in the same conversation. Ask for a different value, a different attribute, or a different audience, and the agent rebuilds from your new request. Refinements update the same segment. Asking for a different segment creates a new one.

The agent adds and builds criteria. It can’t remove or edit existing filters; delete those in the segment canvas. Don't combine an addition and a removal in one request: the agent attempts both, adds the new criteria, and leaves the filter you asked it to remove in place.