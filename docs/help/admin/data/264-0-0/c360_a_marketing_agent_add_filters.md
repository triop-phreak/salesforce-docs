---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c1919ea874509b035995a50a9793a4bb7a56485de4a2cf25fe0645a043fade3
title: Add Filters to a Segment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_marketing_agent_add_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_marketing_agent_add_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18ae7dadc147197d347975916dfc2cc76d9e009c41fdd2931fff0d85d30bf6cd
description: With a segment open on the segment canvas, the Data 360 Marketing Agent adds filters to that segment instead of creating a new one. Work on the canvas whenever you can. The canvas gives you better feedback and lets you validate the segment as the agent builds it.
products:
  - Data 360
release: "264"
---
# Add Filters to a Segment

With a segment open on the segment canvas, the Data 360 Marketing Agent adds filters to that segment instead of creating a new one. Work on the canvas whenever you can. The canvas gives you better feedback and lets you validate the segment as the agent builds it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d91845e69">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91845e69 ">To edit a segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91845e69 ">
              <p>Any one of these permission sets:</p><a name="c360_a_marketing_agent_add_filters__ul_perm_mktg_agent_add_filters"><!-- --></a>
              <ul id="c360_a_marketing_agent_add_filters__ul_perm_mktg_agent_add_filters">
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Stay on the segment canvas for the whole conversation. Don’t go back to the Segments page or open a different segment while the agent is working.

1. Open the segment on the segment canvas and click the Agentforce icon in the global header.
    
    If the panel opens on a different agent, select **Data 360 Marketing Agent** from the menu next to the agent name. To keep the panel open while you work in the canvas, click the pin icon in the panel header.
2. Describe the filter you want to add.
    
    For example: Add a filter for customers who visited the pricing page last week.
3. Answer any questions about attributes or values.
    
    See [Answer the Agent’s Questions](https://help.salesforce.com/s/articleView?id=data.c360_a_marketing_agent_build_segment.htm&release=264.0.0&type=5 "Describe the audience you want in plain language, and the Data 360 Marketing Agent works out the filter criteria and creates a segment for you. The agent builds standard, nested, waterfall, and real-time segments, and filters can include calculated insights.") in Build a Segment by Describing It.
4. Review the filter in the agent’s response and on the canvas.
    
    The agent shows what it built, for example Filter: Gender Identity equals male.
5. If the agent returns an **Add filters** button in the Agentforce panel, click it to apply the filter.
    
    Your canvas doesn’t change until you do.
6. Save the segment.
    
    The agent doesn’t save for you.

New filters are reconciled with the criteria already on your canvas. Review the canvas before you publish or activate. See [Review What the Agent Built](https://help.salesforce.com/s/articleView?id=data.c360_a_marketing_agent_build_segment.htm&release=264.0.0&type=5 "Describe the audience you want in plain language, and the Data 360 Marketing Agent works out the filter criteria and creates a segment for you. The agent builds standard, nested, waterfall, and real-time segments, and filters can include calculated insights.") in Build a Segment by Describing It.

#### See Also

- [_Salesforce Help_: Create a Standard Segment in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_segment.htm&release=264.0.0&type=5 "Create a standard segment based on a data model object and then publish the segment to activation targets.")
- [_Salesforce Help_: Segment Canvas](https://help.salesforce.com/s/articleView?id=data.c360_a_segment_canvas_interface.htm&release=264.0.0&type=5 "Use the segment canvas in Data 360 to select direct and related attributes to narrow down a created segment to your target audience.")