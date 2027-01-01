---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37b5b856195201d581721643826ca62dcb6ae78502bac30f249eed59d15ffea3
title: "Subagent: Program Forecasts to Opportunities"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_forecast_to_opportunity_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_forecast_to_opportunity_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b65e72114eaa4955a2e141a73dd1db5a0b0dfd673b28d63fb00cb66f19100ccb
description: The Program Forecasts to Opportunities topic in the Sales Planning agent template streamlines sales planning by helping users convert manufacturing program component forecasts into sales opportunities. With natural language filters such as greater than, less than, between values, or by location or product name, these filtered forecasts can then be grouped and transformed into Salesforce opportunities for efficient pipeline development.
products:
  - Manufacturing
release: "264"
---
# Subagent: Program Forecasts to Opportunities

The Program Forecasts to Opportunities topic in the Sales Planning agent template streamlines sales planning by helping users convert manufacturing program component forecasts into sales opportunities. With natural language filters such as greater than, less than, between values, or by location or product name, these filtered forecasts can then be grouped and transformed into Salesforce opportunities for efficient pipeline development.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing add-on to access the action.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note This topic is available only when the Program Based Business feature is enabled.

Here’s how account managers can convert product forecasts into sales opportunities by using Forecast to Opportunity topic.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23056e75">User Input</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23056e78">Action Used</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23056e81">Agent Response</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23056e75 ">User selects the "Transform Forecasts to Opportunities" quick action from the
            agent window.</td>

          <td data-label="Action Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d23056e78 ">NA</td>

          <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d23056e81 ">
            <p>The agent prompts the user to provide filter criteria to refine product
              forecasts.</p>
            <p style="margin-bottom:0;">Recommendations for filters are also displayed.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23056e75 ">“Find products from Program ABC with forecasted quantity above 400”</td>

          <td data-label="Action Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d23056e78 ">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_create_forecasts_to_opty_filter_criteria.htm&amp;language=en_US&amp;type=5" target="_blank">Create Forecasts to Opportunities Filter
                Criteria</a>, <a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_transform_program_forecast_to_opportunity.htm&amp;language=en_US&amp;type=5" target="_blank">Transform Program Forecasts to
                Opportunity</a></p>
          </td>

          <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d23056e81 ">
            <p>The agent dynamically builds a list view matching the filter criteria and displays
              the top 50 matching forecast records. The agent asks if the user would like to add
              more filters. </p>
            <p style="margin-bottom:0;">List views display a maximum of 50 records to ensure optimal performance.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23056e75 ">"No"</td>

          <td data-label="Action Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d23056e78 ">NA</td>

          <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d23056e81 ">
            <p>The agent presents grouping strategy options:</p><a name="mfg_gen_ai_agentforce_forecast_to_opportunity_topic__ul_bvt_32f_rfc"><!-- --></a>
            <ul id="mfg_gen_ai_agentforce_forecast_to_opportunity_topic__ul_bvt_32f_rfc">
              <li>Group by All Dimensions</li>

              <li>Group by Most Granular Dimension</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23056e75 ">User selects a grouping strategy</td>

          <td data-label="Action Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d23056e78 ">NA</td>

          <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d23056e81 ">The agent asks whether to create a new opportunity or use an existing
            one.</td>

        </tr>
        <tr class="">
          <td data-label="User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23056e75 ">User selects "Create a new opportunity" </td>

          <td data-label="Action Used" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d23056e78 ">
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_create_opportunity_details.htm&amp;language=en_US&amp;type=5" target="_blank">Create Opportunity Details</a>, <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US&amp;type=5" target="_blank">Query Records</a></p>
          </td>

          <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d23056e81 ">The agent prompts the user to provide additional filter criteria.</td>

        </tr>
        <tr class="">
          <td data-label="User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23056e75 ">User provides Name and Close Date</td>

          <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d23056e81 ">The agent checks if an AccountId is linked to the manufacturing program and
            fetches a matching account.</td>

        </tr>
        <tr class="">
          <td data-label="User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d23056e75 ">-</td>

          <td data-label="Action Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d23056e78 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_transform_program_forecast_to_opportunity.htm&amp;language=en_US&amp;type=5" target="_blank">Transform Program Forecast to
              Opportunity</a></td>

          <td data-label="Agent Response" class="slds-cell-wrap" style="vertical-align:top;" headers="d23056e81 ">The agent adds the selected forecast to the new opportunity and notifies the user
            once the process is complete.</td>

        </tr>
      </tbody>
    </table>

## Examples of Utterances That Trigger This Topic

- "Transform forecast to opportunities "
- "Transform forecasts of product Brakes with margin greater than 400"
- “Show me all components available in \[location\].”
- “Filter components for \[OEM name\] in \[specific location\].”
- “Find all model variations of \[OEM product\].”
- “Find components from \[supplier\] used in \[OEM product\].”
- “Show me only items with a forecasted quantity above \[X\].”

- **[Considerations for Program Forecasts to Opportunities Topic](https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_forecast_to_opportunity_topic_considerations.htm&release=264.0.0&type=5)**  
    Keep the following considerations in mind while setting up and using the Program Forecasts to Opportunities topic.