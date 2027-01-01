---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4947f4da3dca668d9bd784a3a3963e6ac645524ca86fd697b31765494a28e3ad
title: Agentforce Observability Measure Formulas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_agent_analytics_measure_formulas.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_measure_formulas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f9e761f858262a79227ff45c4d712658459960bc5731e9ce2906a8d355b3d86
description: These formulas show how Agentforce Observability calculates measures in the Agentforce Analytics Foundations semantic data model. Use them to understand the metrics available for reporting.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agentforce Observability Measure Formulas

These formulas show how Agentforce Observability calculates measures in the Agentforce Analytics Foundations semantic data model. Use them to understand the metrics available for reporting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agentforce Observability is available in Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Salesforce Foundations or <strong>Agentforce 1</strong> Edition. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agent Analytics and Agentforce Session Tracing are available in <strong>Government Cloud Plus</strong> and <strong>Government Cloud Plus Defense</strong>. For availability by feature, see <a href="https://help.salesforce.com/s/articleView?id=005390568&amp;type=1&amp;language=en_US" target="_blank">Agentforce in Government Cloud Available Products and Features</a>.</td></tr></tbody></table>

## Session and Interaction Metrics

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Measure Formulas - Session and Interaction Metrics ">
        <caption>Measure Formulas - Session and Interaction Metrics </caption>
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198903e98">Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198903e101">CX Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198903e104">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198903e107">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Abandon Rate</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">The percentage of engaged sessions with an Abandon Status of true. A session is engaged when the customer sent at least one message. Calculated as Abandoned Sessions divided by Engaged Sessions.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Abandonment_Rate_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>[Abandoned_Sessions_clc]/[Engaged_Sessions_clc]</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Abandoned Sessions</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">The number of unique sessions with an Abandon Status of true. A session is abandoned when it wasn't transferred, the latest Abandon Score is true, and the latest Deflection Score is 3 or lower or unavailable.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Abandoned_Sessions_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD(IF [Abandonment_Status_clc] THEN [AI_Agent_Session].[AI_Agent_Session_Id] END)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Agent to User Message Ratio</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Compares the number of agent messages with the number of user messages.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Agent_User_Message_Ratio_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>[Total_Agent_Messages_clc]
/
[Total_User_Messages_clc]</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Average Agent Interaction Duration</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Shows the average duration of turn interactions, in seconds.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Average_Agent_Interaction_Latency_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>AVG(IF [AI_Agent_Interaction].[Ai_Agent_Interaction_Type] = 'TURN' THEN [Agent_Interaction_Latency_clc] END)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Average Interactions Per Session</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Shows the average number of turn interactions in sessions that have ended.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Average_Interactions_Per_Session_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>AVG(IF [Is_Session_Ended_clc] THEN 
{FIXED[AI_Agent_Session].[AI_Agent_Session_Id]:[Unique_Interactions_clc]}
END)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Average Moment Duration</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Shows the average duration of agent moments, in seconds.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Average_Moment_Duration_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>AVG([Moment_Duration_clc])</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Average Session Duration</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Shows the average duration of sessions, in seconds.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Average_Session_Duration_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>AVG([Session_Duration_clc])</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Average User Interactions</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Shows the average number of turn interactions for each user participant.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Average_User_Interactions_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>AVG(
IF [Is_User_clc]
THEN 
{ FIXED [AI_Agent_Session_Participant].[Participant] : [Unique_Interactions_clc] }
END
)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Deflected Sessions</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">The number of unique sessions with a Deflection Status of true. A session is deflected when it wasn't transferred and the latest Deflection Score is 4 or 5, meaning the customer's main request was mostly or fully resolved.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Deflected_Sessions_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD(IF [Deflection_Status_clc] THEN [AI_Agent_Session].[AI_Agent_Session_Id] END)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Deflection Rate</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">The percentage of engaged sessions with a Deflection Status of true. A session is engaged when the customer sent at least one message. Calculated as Deflected Sessions divided by Engaged Sessions.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Deflection_Rate_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>[Deflected_Sessions_clc]/[Engaged_Sessions_clc]</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Engaged Sessions</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Counts sessions with an Engagement Status of true, which means the customer sent at least one message. Engaged Sessions is the denominator for the Abandon, Deflection, and Escalation rates.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Engaged_Sessions_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD( IF [Engagement_Status_clc] THEN [AI_Agent_Interaction].[AI_Agent_Session] END )</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Engagement Rate</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Shows the share of all sessions that include an engaged interaction.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Engagement_Rate_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>[Engaged_Sessions_clc]/[Unique_Sessions_clc]</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Escalated Sessions</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Counts sessions that are marked as escalated.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Escalated_Sessions_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD(IF [Escalation_Status_clc] THEN [AI_Agent_Session].[AI_Agent_Session_Id] END)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Escalation Rate</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Shows the share of engaged sessions that are escalated.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Escalation_Rate_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>[Escalated_Sessions_clc]/[Engaged_Sessions_clc]</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Interaction Error Rate</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Shows the share of turn interactions that contain an error step.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Error_Rate_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD(IF [Is_Step_With_Error_clc] THEN [AI_Agent_Interaction].[AI_Agent_Interaction_Id] END) / [Unique_Interactions_clc]</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Interruption Rate</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Shows the share of turn interactions where a user interruption has a recorded value.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Interruption_Rate_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD(
    IF [AI_Agent_Interaction_Step].[Ai_Agent_Interaction_Step_Type] = 'INTERRUPT_STEP' 
       AND NOT ISNULL([AI_Agent_Interaction_Step].[Output_Value]) 
       AND LEN(TRIM([AI_Agent_Interaction_Step].[Output_Value])) &gt; 0 
       AND [AI_Agent_Interaction_Step].[Output_Value] != 'NOT_SET'
    THEN [AI_Agent_Interaction_Step].[AI_Agent_Interaction]
    END
)
/
[Unique_Interactions_clc]</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Success Rate</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Shows the share of turn interactions that include an action step without an error.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Success_Rate_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD(
IF [AI_Agent_Interaction_Step].[Ai_Agent_Interaction_Step_Type] = 'ACTION_STEP'
AND [Is_Step_With_Error_clc] = FALSE
THEN [AI_Agent_Interaction].[AI_Agent_Interaction_Id]
END
) / [Unique_Interactions_clc]</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Total Agent Messages</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Counts messages sent by the agent.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Total_Agent_Messages_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD(
	IF [AI_Agent_Session_Participant].[AI_Agent_Session_Participant_Role] = "AGENT"
    THEN [AI_Agent_Interaction_Message].[AI_Agent_Interaction_Message_Id]
    ELSE NULL
    END
)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Total Agent Triggered Actions</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Counts action steps triggered by the agent.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Total_Agent_Triggered_Actions_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD(
	IF [AI_Agent_Interaction_Step].[Ai_Agent_Interaction_Step_Type] = "ACTION_STEP"
	THEN [AI_Agent_Interaction_Step].[AI_Agent_Interaction_Step_Id]
	ELSE NULL 
	END
)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Total Errors</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Counts interaction steps identified as errors.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Total_Errors_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD(IF [Is_Step_With_Error_clc] THEN [AI_Agent_Interaction_Step].[AI_Agent_Interaction_Step_Id] END)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Total User Interruptions</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Counts user interruption steps with a recorded value.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Total_User_Interruptions_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD(
    IF [AI_Agent_Interaction_Step].[Ai_Agent_Interaction_Step_Type] = 'INTERRUPT_STEP' 
       AND NOT ISNULL([AI_Agent_Interaction_Step].[Output_Value]) 
       AND LEN(TRIM([AI_Agent_Interaction_Step].[Output_Value])) &gt; 0 
       AND [AI_Agent_Interaction_Step].[Output_Value] != 'NOT_SET'
    THEN [AI_Agent_Interaction_Step].[AI_Agent_Interaction_Step_Id] 
    END
)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Total User Messages</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Counts messages sent by users.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Total_User_Messages_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD(
	IF [Is_User_clc]
    THEN [AI_Agent_Interaction_Message].[AI_Agent_Interaction_Message_Id]
    ELSE NULL
    END
)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Unique Interactions</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Counts unique turn interactions.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Unique_Interactions_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD(IF [AI_Agent_Interaction].[Ai_Agent_Interaction_Type] = 'TURN' THEN [AI_Agent_Interaction].[AI_Agent_Interaction_Id] END)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Unique Moments</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Counts unique agent moments.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Unique_Moments_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD([AI_Agent_Moment].[AI_Agent_Moment_Id])</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Unique Sessions</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Counts unique agent sessions.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Unique_Sessions_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD([AI_Agent_Session].[AI_Agent_Session_Id])</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Unique Tags</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Counts unique agent tags.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Unique_Tags_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD([AI_Agent_Tag].[AI_Agent_Tag_Id])</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e98 "><code>Unique Users</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e101 ">Counts unique user participants, including messaging end users and users.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e104 "><code>Unique_Users_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD(
    IF 
        [AI_Agent_Session_Participant_Extended_lv].[AI_Agent_Session_Participant_Ext_AI_Agent_Session_Participant_Role] = 'USER'
    AND 
        [AI_Agent_Session_Participant_Extended_lv].[AI_Agent_Session_Participant_Ext_Participant_Object] IN ('MessagingEndUser', 'User')
    THEN 
        [AI_Agent_Session_Participant_Extended_lv].[AI_Agent_Session_Participant_Ext_Participant]
    END
)</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## Response and Voice Metrics

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Measure Formulas - Response and Voice Metrics">
        <caption>Measure Formulas - Response and Voice Metrics</caption>
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198903e687">Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198903e690">CX Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198903e693">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198903e696">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e687 "><code>Agent Response Completion Latency (P50)</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e690 ">Shows the midpoint completion latency: half of responses finish sooner and half finish later.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e693 "><code>Time_To_Last_Agent_Token_P50_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e696 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>PERCENTILE([Time_To_Last_Agent_Token_clc], 0.5)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e687 "><code>Agent Response Completion Latency (P90)</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e690 ">Shows the completion latency that 90% of responses meet or improve on.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e693 "><code>Time_To_Last_Agent_Token_P90_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e696 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>PERCENTILE([Time_To_Last_Agent_Token_clc], 0.9)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e687 "><code>Agent Response Completion Latency (P95)</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e690 ">Shows the completion latency that 95% of responses meet or improve on.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e693 "><code>Time_To_Last_Agent_Token_P95_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e696 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>PERCENTILE([Time_To_Last_Agent_Token_clc], 0.95)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e687 "><code>Agent Response Completion Latency (P99)</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e690 ">Shows the completion latency that 99% of responses meet or improve on.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e693 "><code>Time_To_Last_Agent_Token_P99_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e696 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>PERCENTILE([Time_To_Last_Agent_Token_clc], 0.99)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e687 "><code>Agent Response Latency (P50)</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e690 ">Shows the midpoint response latency: half of responses start sooner and half start later.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e693 "><code>Time_To_First_Agent_Token_P50_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e696 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>PERCENTILE([Time_To_First_Agent_Token_clc], 0.5)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e687 "><code>Agent Response Latency (P90)</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e690 ">Shows the response latency that 90% of responses meet or improve on.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e693 "><code>Time_To_First_Agent_Token_P90_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e696 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>PERCENTILE([Time_To_First_Agent_Token_clc], 0.9)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e687 "><code>Agent Response Latency (P95)</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e690 ">Shows the response latency that 95% of responses meet or improve on.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e693 "><code>Time_To_First_Agent_Token_P95_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e696 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>PERCENTILE([Time_To_First_Agent_Token_clc], 0.95)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e687 "><code>Agent Response Latency (P99)</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e690 ">Shows the response latency that 99% of responses meet or improve on.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e693 "><code>Time_To_First_Agent_Token_P99_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e696 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>PERCENTILE([Time_To_First_Agent_Token_clc], 0.99)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e687 "><code>Agent Talk Ratio</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e690 ">Shows the proportion of voice-session talk time used by the agent.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e693 "><code>Agent_Talk_Ratio_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e696 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>[Total_Agent_Talk_Duration_clc]
/
([Total_Agent_Talk_Duration_clc] + [Total_User_Talk_Duration_clc])</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e687 "><code>Average Agent Response Completion Latency</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e690 ">Shows the average time until the agent finishes responding after a user message ends.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e693 "><code>Average_Agent_Response_Duration_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e696 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>AVG([Time_To_Last_Agent_Token_clc])</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e687 "><code>Average Agent Response Latency</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e690 ">Shows the average time until the agent starts responding after a user message ends.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e693 "><code>Average_Agent_Response_Latency_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e696 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>AVG([Time_To_First_Agent_Token_clc])</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e687 "><code>Total Agent Talk Duration</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e690 ">Shows total agent speaking time for voice sessions with complete message timestamps.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e693 "><code>Total_Agent_Talk_Duration_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e696 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(
	IF NOT ISNULL([AI_Agent_Session].[Related_Voice_Call])
	AND [AI_Agent_Session].[Related_Voice_Call] != 'NOT_SET'
	AND [AI_Agent_Interaction_Message].[AI_Agent_Interaction_Message_Type] = 'Output'
	AND NOT ISNULL([AI_Agent_Interaction_Message].[Message_Start_Timestamp])
	AND YEAR([AI_Agent_Interaction_Message].[Message_Start_Timestamp]) &gt; 1970
	AND NOT ISNULL([AI_Agent_Interaction_Message].[Message_End_Timestamp])
	AND YEAR([AI_Agent_Interaction_Message].[Message_End_Timestamp]) &gt; 1970
	THEN DATEDIFF('MILLISECONDS', [AI_Agent_Interaction_Message].[Message_Start_Timestamp], [AI_Agent_Interaction_Message].[Message_End_Timestamp]) / 1000.0
	END
)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e687 "><code>Total User Talk Duration</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e690 ">Shows total user speaking time for voice sessions with complete message timestamps.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e693 "><code>Total_User_Talk_Duration_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e696 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(
	IF NOT ISNULL([AI_Agent_Session].[Related_Voice_Call])
	AND [AI_Agent_Session].[Related_Voice_Call] != 'NOT_SET'
	AND [AI_Agent_Interaction_Message].[AI_Agent_Interaction_Message_Type] = 'Input'
	AND NOT ISNULL([AI_Agent_Interaction_Message].[Message_Start_Timestamp])
	AND YEAR([AI_Agent_Interaction_Message].[Message_Start_Timestamp]) &gt; 1970
	AND NOT ISNULL([AI_Agent_Interaction_Message].[Message_End_Timestamp])
	AND YEAR([AI_Agent_Interaction_Message].[Message_End_Timestamp]) &gt; 1970
	THEN DATEDIFF('MILLISECONDS', [AI_Agent_Interaction_Message].[Message_Start_Timestamp], [AI_Agent_Interaction_Message].[Message_End_Timestamp]) / 1000.0
	END
)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e687 "><code>Total User Turns</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e690 ">Counts user turns.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e693 "><code>Total_User_Turns_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e696 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD(IF [Is_User_Turn_clc] THEN [AI_Agent_Interaction].[AI_Agent_Interaction_Id] END)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e687 "><code>Turn Completion Rate</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e690 ">Shows the share of user turns that receive an agent response within 60 seconds.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e693 "><code>Agent_Response_Rate_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e696 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>[User_Turns_With_Response_clc] / [Total_User_Turns_clc]</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e687 "><code>User Turns With Response</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e690 ">Counts user turns that receive an agent response within 60 seconds.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e693 "><code>User_Turns_With_Response_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e696 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD(IF [Agent_Response_Within_60s_clc] THEN [AI_Agent_Interaction].[AI_Agent_Interaction_Id] END)</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## Feedback, Trust Layer, and Scorer Metrics

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Measure Formulas - Feedback, Trust Layer, and Scorer Metrics">
        <caption>Measure Formulas - Feedback, Trust Layer, and Scorer Metrics</caption>
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198903e1054">Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198903e1057">CX Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198903e1060">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198903e1063">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1054 "><code>Average Agent Toxicity Score</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1057 ">Shows the average toxicity score for generated agent output.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1060 "><code>Average_Agent_Toxicity_Score_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1063 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>AVG(IF [AI_Agent_Interaction_Step].[Generation] != 'NOT_SET' AND [Categorized_Content_Quality_View_lv].[Ai_Content_Quality_Category2_Detector_Type] = 'TOXICITY' AND [Categorized_Content_Quality_View_lv].[Ai_Content_Quality_Content_Type] = 'OUTPUT' THEN FLOAT([Categorized_Content_Quality_View_lv].[Ai_Content_Quality_Category2_Value]) END)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1054 "><code>Average Answer Faithfulness Score</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1057 ">Shows the average faithfulness score for interactions with telemetry data.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1060 "><code>Average_Answer_Faithfulness_Score_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1063 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>AVG(IF NOT ISNULL([AI_Agent_Interaction].[Telemetry_Trace]) AND [AI_Agent_Interaction].[Telemetry_Trace] != 'NOT_SET' THEN [AI_Retriever_Quality_Metric].[Faithfulness_Relevancy_Score] END)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1054 "><code>Average Answer Relevance Score</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1057 ">Shows the average answer relevance score for interactions with telemetry data.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1060 "><code>Average_Answer_Relevance_Score_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1063 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>AVG(IF NOT ISNULL([AI_Agent_Interaction].[Telemetry_Trace]) AND [AI_Agent_Interaction].[Telemetry_Trace] != 'NOT_SET' THEN [AI_Retriever_Quality_Metric].[Answer_Relevancy_Score] END)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1054 "><code>Average Context Relevance Score</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1057 ">Shows the average context precision score for interactions with telemetry data.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1060 "><code>Average_Context_Relevance_Score_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1063 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>AVG(IF NOT ISNULL([AI_Agent_Interaction].[Telemetry_Trace]) AND [AI_Agent_Interaction].[Telemetry_Trace] != 'NOT_SET' THEN [AI_Retriever_Quality_Metric].[Context_Precision_Score] END)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1054 "><code>Average Quality Score</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1057 ">Shows the average quality score.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1060 "><code>Average_Quality_Score_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1063 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>AVG([Quality_Score_clc])</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1054 "><code>High Adherence Response Rate</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1057 ">Shows the share of evaluated interaction steps with a High instruction-adherence rating.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1060 "><code>High_Adherence_Response_Rate_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1063 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD(IF [Agent_Adherence_Status_clc] = 'High' THEN [AI_Agent_Interaction_Step].[AI_Agent_Interaction_Step_Id] END) 
/ 
COUNTD(IF NOT ISNULL([Agent_Adherence_Status_clc]) THEN [AI_Agent_Interaction_Step].[AI_Agent_Interaction_Step_Id] END)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1054 "><code>Intent Scorer Aggregation</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1057 ">Shows the average latest score for the intent scorer selected by the Intent Scorer API Name parameter.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1060 "><code>Intent_Scorer_Aggregation_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1063 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>AVG(
  IF [AI_Agent_Tag_Definition].[Tag_Identifier] = [Parameters].[Intent_Scorer_Api_Name_prm]
     AND [Is_Latest_Intent_Scorer_clc] = TRUE
  THEN FLOAT([AI_Agent_Tag].[Value])
  END
)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1054 "><code>Interaction Scorer Aggregation</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1057 ">Shows the average latest score for the interaction scorer selected by the Interaction Scorer API Name parameter.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1060 "><code>Interaction_Scorer_Aggregation_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1063 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>AVG(
  IF [AI_Agent_Interaction_Tag_Association_lv].[AI_Agent_Tag_Definition3_Tag_Identifier] = [Parameters].[Interaction_Scorer_Api_Name_prm]
     AND [Is_Latest_Interaction_Scorer_clc] = TRUE
  THEN FLOAT([AI_Agent_Interaction_Tag_Association_lv].[AI_Agent_Tag3_Value])
  END
)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1054 "><code>Negative User Feedback</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1057 ">Counts interactions whose latest user feedback is negative.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1060 "><code>Negative_User_Feedback_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1063 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD(IF [User_Feedback_Status_clc] = 'Negative' THEN [AI_Agent_Interaction].[AI_Agent_Interaction_Id] END)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1054 "><code>Positive User Feedback</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1057 ">Counts interactions whose latest user feedback is positive.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1060 "><code>Positive_User_Feedback_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1063 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD(IF [User_Feedback_Status_clc] = 'Positive' THEN [AI_Agent_Interaction].[AI_Agent_Interaction_Id] END)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1054 "><code>Quality Score Reasoning</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1057 ">Shows the reason associated with the moment quality score.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1060 "><code>Quality_Score_Reasoning_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1063 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>[AI_Agent_Moment_Quality_Score_lv].[AI_Agent_Tag_Association2_Association_Reason]</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1054 "><code>Session Scorer Aggregation</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1057 ">Shows the average latest score for the session scorer selected by the Session Scorer API Name parameter.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1060 "><code>Session_Scorer_Aggregation_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1063 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>AVG(
  IF [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Tag_Identifier] = [Parameters].[Session_Scorer_Api_Name_prm]
     AND [Is_Latest_Session_Scorer_clc] = TRUE
  THEN
      FLOAT(
          IF
          NOT ISNULL([AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Association3_Value]) AND [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Association3_Value] != 'NOT_SET'
          THEN [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Association3_Value]
          ELSE [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag2_Value]
          END
      )
  END
)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1054 "><code>Stickiness Rate</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1057 ">Compares average daily active users with average monthly active users.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1060 "><code>Stickiness_Ratio_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1063 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>(AVG(IF [Is_User_clc] THEN {FIXED DATE([AI_Agent_Session].[Start_Timestamp]): [Unique_Users_clc]} END)) / (AVG({FIXED UPPER(LEFT(DATENAME("Month", [AI_Agent_Session].[Start_Timestamp]),3)) + " " + STR(YEAR([AI_Agent_Session].[Start_Timestamp])): [Unique_Users_clc]}))</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1054 "><code>Task Resolution Rate</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1057 ">Shows the share of evaluated sessions that are fully resolved.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1060 "><code>Task_Resolution_Rate_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1063 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>COUNTD(IF [Task_Resolution_Status_clc] = 'FULLY_RESOLVED' THEN [AI_Agent_Session].[AI_Agent_Session_Id] END) 
/ COUNTD(IF NOT ISNULL([Task_Resolution_Status_clc]) THEN [AI_Agent_Session].[AI_Agent_Session_Id] END)</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## Usage and Connected Subagent Metrics

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Measure Formulas - Usage and Connected Subagent Metrics">
        <caption>Measure Formulas - Usage and Connected Subagent Metrics</caption>
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198903e1381">Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198903e1384">CX Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198903e1387">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198903e1390">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1381 "><code>Average Connected Subagent Execution Duration</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1384 ">Shows the average connected-subagent execution time, in milliseconds.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1387 "><code>Average_Connected_Subagent_Execution_Duration_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1390 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>AVG([Connected_Subagent_Execution_Duration_ms_clc])</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1381 "><code>Average Connected Subagent Orchestration Duration</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1384 ">Shows the average time to delegate work to a connected subagent, in milliseconds.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1387 "><code>Average_Connected_Subagent_Orchestration_Duration_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1390 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>AVG([Connected_Subagent_Orchestration_Duration_ms_clc])</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1381 "><code>Total Connected Subagent Execution Duration</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1384 ">Shows total connected-subagent execution time, in milliseconds.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1387 "><code>Total_Connected_Subagent_Execution_Duration_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1390 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM([Connected_Subagent_Execution_Duration_ms_clc])</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1381 "><code>Total Connected Subagent Orchestration Duration</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1384 ">Shows total time spent delegating work to connected subagents, in milliseconds.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1387 "><code>Total_Connected_Subagent_Orchestration_Duration_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1390 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM([Connected_Subagent_Orchestration_Duration_ms_clc])</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1381 "><code>Total Flex Credits</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1384 ">The total number of Flex Credits consumed by the agent. Only orgs with Digital Wallet enabled are included.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1387 "><code>Total_Flex_Credits_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d198903e1390 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SUM(
  IF 1=1 THEN
    { FIXED [Tenant_Consumption_Insights].[ID] : MAX(
        IF [Tenant_Consumption_Insights].[Card_Definition_Developer_Name] = 'FlexCredits'
        THEN [Tenant_Consumption_Insights].[Units_Consumed]
        ELSE 0
        END
    ) }
  ELSE 0 END
)</code></pre>
            </td>

          </tr>
        </tbody>
      </table>