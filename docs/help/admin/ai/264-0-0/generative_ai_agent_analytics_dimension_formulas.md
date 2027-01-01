---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10f05e438ff144cc8542931c2caf42a48b4c7aee895ca77600382343971c38f0
title: Agentforce Observability Dimension Formulas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_agent_analytics_dimension_formulas.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_dimension_formulas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a864da1247815ba5481713174c38353f63828eeb2349a456aa9482f556ef569
description: These formulas show how Agentforce Observability calculates dimensions in the Agentforce Analytics Foundations semantic data model. Use them to understand the fields available for reporting.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agentforce Observability Dimension Formulas

These formulas show how Agentforce Observability calculates dimensions in the Agentforce Analytics Foundations semantic data model. Use them to understand the fields available for reporting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agentforce Observability is available in Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Salesforce Foundations or <strong>Agentforce 1</strong> Edition. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agent Analytics and Agentforce Session Tracing are available in <strong>Government Cloud Plus</strong> and <strong>Government Cloud Plus Defense</strong>. For availability by feature, see <a href="https://help.salesforce.com/s/articleView?id=005390568&amp;type=1&amp;language=en_US" target="_blank">Agentforce in Government Cloud Available Products and Features</a>.</td></tr></tbody></table>

## Session Outcome and Status Fields

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Dimension Formulas - Session Outcome and Status Fields">
        <caption>Dimension Formulas - Session Outcome and Status Fields</caption>
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208452e98">Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208452e101">CX Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208452e104">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208452e107">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e98 "><code>Abandon Status</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e101 ">Indicates whether an LLM classified the session as abandoned, meaning the customer's request went unresolved. True if the session wasn't transferred, the latest Abandon Score is true, and the latest Deflection Score is 3 or lower or unavailable.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e104 "><code>Abandonment_Status_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF IFNULL({ FIXED [AI_Agent_Session].[AI_Agent_Session_Id] : MAX([Escalation_Status_clc]) }, FALSE) = FALSE AND { FIXED [AI_Agent_Session].[AI_Agent_Session_Id] : MAX(IF [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Source_Tag_Reference] = 'std_Abandonment_Score' AND [Is_Latest_Session_Scorer_clc] = TRUE THEN [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag2_Value] END) } = 'TRUE' AND IFNULL(INT({ FIXED [AI_Agent_Session].[AI_Agent_Session_Id] : MAX(IF [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Source_Tag_Reference] = 'std_Deflection_Score' AND [Is_Latest_Session_Scorer_clc] = TRUE THEN [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag2_Value] END) }), 0) &lt;= 3 THEN TRUE ELSE FALSE END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e98 "><code>Deflection Status</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e101 ">Indicates whether an LLM classified the session as deflected, meaning the customer's main request was resolved. True if the session wasn't transferred and the latest Deflection Score is 4 (mostly resolved, with minor gaps) or 5 (fully resolved).</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e104 "><code>Deflection_Status_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{ FIXED [AI_Agent_Session].[AI_Agent_Session_Id] : IFNULL(MAX([Escalation_Status_clc]), FALSE) = FALSE AND INT(MAX(IF [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Source_Tag_Reference] = 'std_Deflection_Score' AND [Is_Latest_Session_Scorer_clc] = TRUE THEN [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag2_Value] END)) IN (4, 5) }</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e98 "><code>Engagement Status</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e101 ">Indicates whether the customer sent at least one message in the session. The status is true when the session has at least one interaction message of type Input. Session Outcome and the Abandon, Deflection, and Escalation rates use this field, not Is Interaction Engaged.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e104 "><code>Engagement_Status_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IFNULL(
  { FIXED [AI_Agent_Interaction_Message].[AI_Agent_Session] :
      MAX(IF [AI_Agent_Interaction_Message].[AI_Agent_Interaction_Message_Type] = 'Input' THEN 1 ELSE 0 END) &gt; 0
  },
  FALSE)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e98 "><code>Escalation Status</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e101 ">Indicates whether a session was escalated. The status is true when any one of these conditions is met: a SESSION_END step is named CLOSED_TRANSFERRED; a step is named CLOSED_TRANSFERRED and the latest interaction ended 24 or more hours ago; or the latest Escalation Score is true.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e104 "><code>Escalation_Status_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{ FIXED [AI_Agent_Session].[AI_Agent_Session_Id] :
    MAX(IF [AI_Agent_Interaction_Step].[Ai_Agent_Interaction_Step_Type] = 'SESSION_END'
        AND [AI_Agent_Interaction_Step].[Name] = 'CLOSED_TRANSFERRED'
        THEN 1 ELSE 0 END) &gt; 0
    OR
    ( MAX(IF [AI_Agent_Interaction_Step].[Name] = 'CLOSED_TRANSFERRED' THEN 1 ELSE 0 END) &gt; 0
      AND DATEDIFF('HOUR', MAX([AI_Agent_Interaction].[End_Timestamp]), NOW()) &gt;= 24 )
    OR
    IFNULL(
        MAX(IF [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Source_Tag_Reference] = 'std_Escalation_Score'
            AND [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag2_Value] = 'TRUE'
            THEN [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Association3_Created_Date] END)
        = MAX(IF [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Source_Tag_Reference] = 'std_Escalation_Score'
            THEN [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Association3_Created_Date] END),
        FALSE)
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e98 "><code>Is Interaction Engaged</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e101 ">Indicates whether the interaction includes one or more user messages. Engagement Status doesn’t use this field.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e104 "><code>Is_Interaction_Engaged_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>[Total_User_Messages_Per_Interaction_clc] &gt; 0</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e98 "><code>Is Interaction With Errors</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e101 ">Indicates whether any step in the interaction contains an error.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e104 "><code>Is_Interaction_With_Errors_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{ FIXED [AI_Agent_Interaction].[AI_Agent_Interaction_Id] : MAX([Is_Step_With_Error_clc]) }</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e98 "><code>Is Session Ended</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e101 ">Indicates whether a session has a SESSION_END event or has been inactive for at least 24 hours.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e104 "><code>Is_Session_Ended_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{ FIXED [AI_Agent_Session].[AI_Agent_Session_Id] : MAX(
  IF [AI_Agent_Interaction].[Ai_Agent_Interaction_Type]='SESSION_END'
  OR DATEDIFF('HOUR', { FIXED [AI_Agent_Session].[AI_Agent_Session_Id] : MAX(
  						[AI_Agent_Interaction].[End_Timestamp]) },
                        NOW()
             ) &gt;= 24
  THEN TRUE
  ELSE FALSE
  END
  )
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e98 "><code>Is Step With Error</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e101 ">Indicates whether an interaction step contains a meaningful error message, excluding placeholder and no-error values.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e104 "><code>Is_Step_With_Error_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF NOT ISNULL([AI_Agent_Interaction_Step].[Error_Message]) AND LEN(TRIM([AI_Agent_Interaction_Step].[Error_Message])) &gt; 0 AND [AI_Agent_Interaction_Step].[Error_Message] != 'NOT_SET' AND [AI_Agent_Interaction_Step].[Error_Message] != 'None' AND NOT (CONTAINS([AI_Agent_Interaction_Step].[Error_Message], '"message":"None"') AND CONTAINS([AI_Agent_Interaction_Step].[Error_Message], '"source":"mgr.step.error"')) THEN TRUE ELSE FALSE END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e98 "><code>Is Sub Session</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e101 ">Indicates whether the session continues from an earlier session.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e104 "><code>Is_Sub_Session_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF NOT (ISNULL([AI_Agent_Session].[Previous_Session_Id]) OR [AI_Agent_Session].[Previous_Session_Id] = 'NOT_SET')
THEN TRUE
ELSE FALSE
END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e98 "><code>Is User</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e101 ">Indicates whether the participant is a user or messaging end user.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e104 "><code>Is_User_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF
	[AI_Agent_Session_Participant].[AI_Agent_Session_Participant_Role]='USER'
AND
	[AI_Agent_Session_Participant].[Participant_Object] IN ('MessagingEndUser','User')
THEN TRUE
ELSE FALSE
END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e98 "><code>Is User Turn</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e101 ">Indicates whether the interaction is a turn from a user.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e104 "><code>Is_User_Turn_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF [Is_User_clc] AND [AI_Agent_Interaction].[Ai_Agent_Interaction_Type] = 'TURN' THEN TRUE ELSE FALSE END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e98 "><code>Session Ambiguous</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e101 ">Indicates a session that is not escalated, has a low deflection score, and is not marked as abandoned.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e104 "><code>Is_Session_Ambiguous_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF IFNULL({ FIXED [AI_Agent_Session].[AI_Agent_Session_Id] : MAX([Escalation_Status_clc]) }, FALSE) = FALSE AND IFNULL(INT({ FIXED [AI_Agent_Session].[AI_Agent_Session_Id] : MAX(IF [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Source_Tag_Reference] = 'std_Deflection_Score' AND [Is_Latest_Session_Scorer_clc] = TRUE THEN [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag2_Value] END) }), 0) &lt;= 3 AND { FIXED [AI_Agent_Session].[AI_Agent_Session_Id] : MAX(IF [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Source_Tag_Reference] = 'std_Abandonment_Score' AND [Is_Latest_Session_Scorer_clc] = TRUE AND ([AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag2_Value] = 'FALSE' OR [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag2_Value] = 'Unsure') THEN TRUE ELSE FALSE END) } = TRUE THEN TRUE ELSE FALSE END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e98 "><code>Session Duration</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e101 ">For an ended session, shows the seconds from the first turn start to the last turn end.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e104 "><code>Session_Duration_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{ FIXED [AI_Agent_Session].[AI_Agent_Session_Id] : MAX(
    IF [Is_Session_Ended_clc]
    THEN DATEDIFF( 'SECOND',
    { FIXED [AI_Agent_Session].[AI_Agent_Session_Id] : 
        MIN( IF [AI_Agent_Interaction].[Ai_Agent_Interaction_Type]='TURN' 
        THEN [AI_Agent_Interaction].[Start_Timestamp]
        END
        ) },
    { FIXED [AI_Agent_Session].[AI_Agent_Session_Id] : 
        MAX(IF [AI_Agent_Interaction].[Ai_Agent_Interaction_Type]='TURN' 
        THEN [AI_Agent_Interaction].[End_Timestamp]
        END
        ) }
    )
    END 
) }</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e98 "><code>Session Outcome</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e101 ">Classifies the session outcome as Escalated, Unengaged, Deflected, Abandoned, Not Resolved, Not Abandoned, or Not set.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e104 "><code>Session_Outcome_Base_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e107 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF IFNULL({ FIXED [AI_Agent_Session].[AI_Agent_Session_Id] : MAX([Escalation_Status_clc]) }, FALSE) THEN 'Escalated' ELSEIF [Engagement_Status_clc] = FALSE THEN 'Unengaged' ELSEIF IFNULL({ FIXED [AI_Agent_Session].[AI_Agent_Session_Id] : MAX([Deflection_Status_clc]) }, FALSE) THEN 'Deflected' ELSEIF IFNULL([Abandonment_Status_clc], FALSE) THEN 'Abandoned' ELSEIF IFNULL([Is_Session_Ambiguous_clc], FALSE) THEN 'Not Resolved, Not Abandoned' ELSE 'Not set' END</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## Scorer, Feedback, and Quality Fields

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Dimension Formulas - Scorer, Feedback, and Quality Fields">
        <caption>Dimension Formulas - Scorer, Feedback, and Quality Fields</caption>
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208452e425">Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208452e428">CX Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208452e431">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208452e434">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e425 "><code>Agent Adherence Status</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e428 ">Shows the Instruction Adherence evaluation category for generated interaction steps.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e431 "><code>Agent_Adherence_Status_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e434 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{ FIXED [AI_Agent_Interaction_Step].[AI_Agent_Interaction_Step_Id] : MAX(IF NOT ISNULL([AI_Agent_Interaction_Step].[Generation]) AND [AI_Agent_Interaction_Step].[Generation] != 'NOT_SET' AND [Ai_Content_Quality_Category].[Detector_Type] = 'InstructionAdherence' THEN [Ai_Content_Quality_Category].[Category] END) }</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e425 "><code>Custom Scorer Dimension Values</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e428 ">Shows a custom scorer dimension together with its recorded value.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e431 "><code>Custom_Scorer_Dimension_Values_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e434 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF NOT ISNULL([Custom_Scorer_Dimensions_clc]) THEN
    [Custom_Scorer_Dimensions_clc]+" : "+[AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag2_Value]
ELSE
 '--'
END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e425 "><code>Custom Scorer Dimensions</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e428 ">Shows the identifier for an active nonstandard scorer that can be used as a dimension.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e431 "><code>Custom_Scorer_Dimensions_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e434 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF [Custom_Scorer_Semantic_Type_clc] = 'Dimension'
AND [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition_Association3_Is_Active] = TRUE
AND [Is_Session_Scorer_Standard_clc] = FALSE
AND (
    [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Source_Type] = 'Predefined'
    OR
    (
        [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Source_Type] = 'OpenEnded'
        AND NOT ISNULL([AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag2_Value])
        AND [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag2_Value] != 'NOT_SET'
    )
)
THEN [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Tag_Identifier] 
END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e425 "><code>Custom Scorer Measures</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e428 ">Shows the identifier for an active nonstandard scorer that can be used as a measure.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e431 "><code>Custom_Scorer_Measures_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e434 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF [Custom_Scorer_Semantic_Type_clc] = 'Measurement'
AND [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition_Association3_Is_Active] = TRUE
AND [Is_Session_Scorer_Standard_clc] = FALSE
AND (
    [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Source_Type] = 'Predefined'
    OR
    [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Source_Type] = 'OpenEnded'
)
THEN [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Tag_Identifier] 
ELSE '--'
END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e425 "><code>Custom Scorer Semantic Type</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e428 ">Classifies a custom scorer as a Measurement or Dimension based on its defined semantic type or data type.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e431 "><code>Custom_Scorer_Semantic_Type_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e434 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF NOT ISNULL([AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Semantic_Type]) 
AND LEN(TRIM([AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Semantic_Type])) &gt; 0
THEN [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Semantic_Type]
ELSEIF [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Data_Type] = 'Integer' 
OR [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Data_Type] = 'Number' 
THEN 'Measurement'
ELSE 'Dimension'
END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e425 "><code>Is Intent Scorer Standard</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e428 ">Indicates whether an intent scorer is a standard scorer.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e431 "><code>Is_Intent_Scorer_Standard_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e434 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF 
    LEFT([AI_Agent_Tag_Definition].[Source_Tag_Reference], 4) = 'std_'
    OR 
    [AI_Agent_Tag_Definition].[Developer_Name] = 'Quality_Score'
THEN TRUE
ELSE FALSE
END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e425 "><code>Is Interaction Scorer Standard</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e428 ">Indicates whether an interaction scorer is a standard scorer.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e431 "><code>Is_Interaction_Scorer_Standard_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e434 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF 
    LEFT([AI_Agent_Interaction_Tag_Association_lv].[AI_Agent_Tag_Definition3_Source_Tag_Reference], 4) = 'std_'
THEN TRUE
ELSE FALSE
END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e425 "><code>Is Latest Intent Scorer</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e428 ">Indicates whether this is the most recently created scorer result for the moment and scorer.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e431 "><code>Is_Latest_Intent_Scorer_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e434 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>[AI_Agent_Tag_Association].[Created_Date] = 
{ FIXED [AI_Agent_Tag_Association].[AI_Agent_Moment_Id], 
        [AI_Agent_Tag_Definition].[Tag_Identifier] : 
  MAX([AI_Agent_Tag_Association].[Created_Date]) }</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e425 "><code>Is Latest Interaction Scorer</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e428 ">Indicates whether this is the most recently created scorer result for the interaction and scorer.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e431 "><code>Is_Latest_Interaction_Scorer_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e434 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>[AI_Agent_Interaction_Tag_Association_lv].[AI_Agent_Tag_Association4_Created_Date] = 
{ FIXED [AI_Agent_Interaction_Tag_Association_lv].[AI_Agent_Tag_Association4_AI_Agent_Interaction], 
        [AI_Agent_Interaction_Tag_Association_lv].[AI_Agent_Tag_Definition3_Tag_Identifier] : 
  MAX([AI_Agent_Interaction_Tag_Association_lv].[AI_Agent_Tag_Association4_Created_Date]) }</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e425 "><code>Is Latest Session Scorer</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e428 ">Indicates whether this is the most recently created scorer result for the session and scorer.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e431 "><code>Is_Latest_Session_Scorer_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e434 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>[AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Association3_Created_Date] = 
{ FIXED [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Association3_AI_Agent_Session_Id], 
        [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Tag_Identifier] : 
  MAX([AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Association3_Created_Date]) }</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e425 "><code>Is Session Scorer Standard</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e428 ">Indicates whether a session scorer is a standard scorer.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e431 "><code>Is_Session_Scorer_Standard_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e434 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF LEFT([AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Source_Tag_Reference], 4) = 'std_'
OR [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Source_Tag_Reference] = 'Quality_Score'
OR [AI_Agent_Session_Tag_Association_lv].[AI_Agent_Tag_Definition2_Source_Tag_Reference] = 'AIE_Request_Category'
THEN TRUE
ELSE FALSE
END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e425 "><code>Quality Score</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e428 ">Shows the moment quality score as a whole number.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e431 "><code>Quality_Score_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e434 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>INT([AI_Agent_Moment_Quality_Score_lv].[AI_Agent_Tag1_Value])</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e425 "><code>Task Resolution Status</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e428 ">Shows the latest Task Resolution evaluation category for generated steps in the session.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e431 "><code>Task_Resolution_Status_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e434 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{ FIXED [AI_Agent_Session].[AI_Agent_Session_Id] : MAX(
    IF NOT ISNULL([AI_Agent_Interaction_Step].[Generation]) 
    AND [AI_Agent_Interaction_Step].[Generation] != 'NOT_SET' 
    AND [Ai_Content_Quality_Category].[Detector_Type] = 'TaskResolution'
    AND [AI_Agent_Interaction_Step].[Start_Timestamp] = 
        { FIXED [AI_Agent_Session].[AI_Agent_Session_Id] : MAX(
            IF NOT ISNULL([AI_Agent_Interaction_Step].[Generation]) 
            AND [AI_Agent_Interaction_Step].[Generation] != 'NOT_SET' 
            AND [Ai_Content_Quality_Category].[Detector_Type] = 'TaskResolution'
            THEN [AI_Agent_Interaction_Step].[Start_Timestamp] 
            END
        ) }
    THEN [Ai_Content_Quality_Category].[Category] 
    END
) }</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e425 "><code>User Feedback Status</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e428 ">Shows Positive or Negative based on the most recent feedback for the interaction, or N/A when no feedback exists.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e431 "><code>User_Feedback_Status_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e434 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IFNULL({ FIXED [AI_Agent_Interaction].[AI_Agent_Interaction_Id] : MAX(IF [Ai_Feedback].[Timestamp] = { FIXED [AI_Agent_Interaction].[AI_Agent_Interaction_Id] : MAX([Ai_Feedback].[Timestamp]) } THEN CASE [Ai_Feedback].[Feedback] WHEN 'GOOD' THEN 'Positive' WHEN 'BAD' THEN 'Negative' END END) }, 'N/A')</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## Message and Response Timing Fields

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Dimension Formulas - Message and Response Timing Fields">
        <caption>Dimension Formulas - Message and Response Timing Fields</caption>
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208452e752">Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208452e755">CX Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208452e758">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208452e761">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e752 "><code>Agent Interaction Duration</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e755 ">Shows the interaction duration in seconds, from start to end.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e758 "><code>Agent_Interaction_Latency_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e761 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>DATEDIFF('SECOND', [AI_Agent_Interaction].[Start_Timestamp], [AI_Agent_Interaction].[End_Timestamp])</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e752 "><code>Agent Response Completion Latency</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e755 ">For eligible turns after July 10, 2026, shows milliseconds from the user message end until the agent finishes responding.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e758 "><code>Time_To_Last_Agent_Token_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e761 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF [AI_Agent_Interaction].[Start_Timestamp] &gt; #2026-07-10 00:00:00# AND [AI_Agent_Interaction].[Ai_Agent_Interaction_Type] = 'TURN' AND [Does_Interaction_Include_Only_Populated_Messages_clc] AND [Total_User_Messages_Per_Interaction_clc] = [Total_Agent_Messages_Per_Interaction_clc] THEN DATEDIFF('MILLISECONDS', [User_Turn_Timestamp_clc], [Agent_Response_End_Timestamp_clc]) END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e752 "><code>Agent Response End Timestamp</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e755 ">Shows when the agent finishes responding in an interaction.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e758 "><code>Agent_Response_End_Timestamp_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e761 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{ FIXED [AI_Agent_Interaction].[AI_Agent_Interaction_Id] :
    MAX(
      IF NOT [Is_User_clc] THEN
        IF [AI_Agent_Interaction_Message].[Message_End_Timestamp]
             &gt;= [AI_Agent_Interaction_Message].[Message_Sent_Timestamp]
        THEN [AI_Agent_Interaction_Message].[Message_End_Timestamp]
        ELSE [AI_Agent_Interaction_Message].[Message_Sent_Timestamp]
        END
      END
    ) }</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e752 "><code>Agent Response Latency</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e755 ">For eligible turns after July 10, 2026, shows milliseconds from the user message end until the agent starts responding.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e758 "><code>Time_To_First_Agent_Token_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e761 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF [AI_Agent_Interaction].[Start_Timestamp] &gt; #2026-07-10 00:00:00# AND [AI_Agent_Interaction].[Ai_Agent_Interaction_Type] = 'TURN' AND [Does_Interaction_Include_Only_Populated_Messages_clc] AND [Total_User_Messages_Per_Interaction_clc] = [Total_Agent_Messages_Per_Interaction_clc] THEN DATEDIFF('MILLISECONDS', [User_Turn_Timestamp_clc], [Agent_Response_Timestamp_clc]) END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e752 "><code>Agent Response Start Timestamp</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e755 ">Shows when the agent starts responding in an interaction.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e758 "><code>Agent_Response_Timestamp_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e761 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{ FIXED [AI_Agent_Interaction].[AI_Agent_Interaction_Id] :
    MAX(
      IF NOT [Is_User_clc] THEN
        IF [AI_Agent_Interaction_Message].[Message_Start_Timestamp]
             &lt;= [AI_Agent_Interaction_Message].[Message_Sent_Timestamp]
        THEN [AI_Agent_Interaction_Message].[Message_Start_Timestamp]
        ELSE [AI_Agent_Interaction_Message].[Message_Sent_Timestamp]
        END
      END
    ) }</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e752 "><code>Agent Response Time in Seconds</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e755 ">Shows agent response latency in seconds.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e758 "><code>Response_Time_Seconds_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e761 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>[Time_To_First_Agent_Token_clc] / 1000</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e752 "><code>Does Interaction Include Only Populated Messages</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e755 ">Indicates whether every message in the interaction has content.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e758 "><code>Does_Interaction_Include_Only_Populated_Messages_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e761 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{ FIXED [AI_Agent_Interaction].[AI_Agent_Interaction_Id] : MIN(IF NOT ISNULL([AI_Agent_Interaction_Message].[Content]) AND [AI_Agent_Interaction_Message].[Content] &lt;&gt; '' THEN TRUE ELSE FALSE END) }</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e752 "><code>Is Agent Response Within 60s</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e755 ">Indicates whether the agent begins responding within 60 seconds.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e758 "><code>Agent_Response_Within_60s_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e761 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF [Response_Time_Seconds_clc] &gt;= 0 AND [Response_Time_Seconds_clc] &lt;= 60 THEN TRUE ELSE FALSE END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e752 "><code>Moment Duration</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e755 ">Shows the moment duration in seconds, from start to end.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e758 "><code>Moment_Duration_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e761 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>DATEDIFF('SECOND', [AI_Agent_Moment].[Start_Timestamp], [AI_Agent_Moment].[End_Timestamp])</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e752 "><code>Total Agent Messages per Interaction</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e755 ">Counts nonuser messages in the interaction.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e758 "><code>Total_Agent_Messages_Per_Interaction_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e761 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{ FIXED [AI_Agent_Interaction].[AI_Agent_Interaction_Id] :
    COUNTD(
        IF NOT [Is_User_clc]
        THEN [AI_Agent_Interaction_Message].[AI_Agent_Interaction_Message_Id]
        END
    )
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e752 "><code>Total User Messages per Interaction</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e755 ">Counts user messages in the interaction.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e758 "><code>Total_User_Messages_Per_Interaction_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e761 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{ FIXED [AI_Agent_Interaction].[AI_Agent_Interaction_Id] :
    COUNTD(
        IF [Is_User_clc]
        THEN [AI_Agent_Interaction_Message].[AI_Agent_Interaction_Message_Id]
        END
    )
}</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e752 "><code>User Message End Timestamp</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e755 ">Shows when the user message ends in an interaction.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e758 "><code>User_Turn_Timestamp_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e761 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{ FIXED [AI_Agent_Interaction].[AI_Agent_Interaction_Id] :
    MAX(
      IF [Is_User_clc] THEN
        IF [AI_Agent_Interaction_Message].[Message_End_Timestamp]
             &gt;= [AI_Agent_Interaction_Message].[Message_Sent_Timestamp]
        THEN [AI_Agent_Interaction_Message].[Message_End_Timestamp]
        ELSE [AI_Agent_Interaction_Message].[Message_Sent_Timestamp]
        END
      END
    ) }</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## Agent, Action, and Connected Subagent Fields

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Dimension Formulas - Agent, Action, and Connected Subagent Fields">
        <caption>Dimension Formulas - Agent, Action, and Connected Subagent Fields</caption>
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208452e1039">Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208452e1042">CX Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208452e1045">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208452e1048">Formula</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1039 "><code>Action Label</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1042 ">For action steps, shows the action label when available; otherwise shows the step name.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1045 "><code>Tool_Label_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1048 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF [AI_Agent_Interaction_Step].[Ai_Agent_Interaction_Step_Type] = 'ACTION_STEP'
THEN
    IF NOT ISNULL({ FIXED [AI_Agent_Interaction_Step].[AI_Agent_Interaction_Step_Id] : MAX([AI_Agent_Action].[AI_Agent_Action_Id]) }) 
    THEN { FIXED [AI_Agent_Interaction_Step].[AI_Agent_Interaction_Step_Id] : MAX([AI_Agent_Action].[Label3]) }
    ELSE [AI_Agent_Interaction_Step].[Name]
    END
END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1039 "><code>Agent Label</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1042 ">Shows the bot label when available; otherwise shows the agent API name.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1045 "><code>Agent_Label_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1048 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF 
    NOT ISNULL({ FIXED [AI_Agent_Session_Participant].[AI_Agent_Session_Participant_Id] : MAX([Bot].[Label]) }) 
THEN 
    { FIXED [AI_Agent_Session_Participant].[AI_Agent_Session_Participant_Id] : MAX([Bot].[Label]) }
ELSE 
    [AI_Agent_Session_Participant].[AI_Agent_Api_Name]
END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1039 "><code>Connected Subagent Api Name</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1042 ">Shows the connected subagent API name from the handoff step.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1045 "><code>Connected_Subagent_Api_Name_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1048 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF [AI_Agent_Interaction_Step].[Ai_Agent_Interaction_Step_Type] = 'RELATED_AGENT_STEP' THEN REGEXP_EXTRACT([AI_Agent_Interaction_Step].[Attribute], 'related_agent_api_name":"([^"]*)') END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1039 "><code>Connected Subagent Execution Duration</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1042 ">Shows connected-subagent execution time, in milliseconds.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1045 "><code>Connected_Subagent_Execution_Duration_ms_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1048 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF [AI_Agent_Interaction_Step].[Ai_Agent_Interaction_Step_Type] = 'RELATED_AGENT_STEP' THEN INT(REGEXP_EXTRACT([AI_Agent_Interaction_Step].[Attribute], '"sub_agent_execution_latency_ms":(\d+)')) END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1039 "><code>Connected Subagent Interaction Id</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1042 ">Shows the connected subagent interaction ID from the handoff step.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1045 "><code>Connected_Subagent_Interaction_Id_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1048 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF [AI_Agent_Interaction_Step].[Ai_Agent_Interaction_Step_Type] = 'RELATED_AGENT_STEP' THEN REGEXP_EXTRACT([AI_Agent_Interaction_Step].[Attribute], 'related_agent_interaction_id":"([^"]*)') END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1039 "><code>Connected Subagent Name</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1042 ">Shows the connected subagent name from the handoff step.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1045 "><code>Connected_Subagent_Name_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1048 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF [AI_Agent_Interaction_Step].[Ai_Agent_Interaction_Step_Type] = 'RELATED_AGENT_STEP' THEN REGEXP_EXTRACT([AI_Agent_Interaction_Step].[Attribute], 'related_agent_name":"([^"]*)') END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1039 "><code>Connected Subagent Orchestration Duration</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1042 ">Shows handoff and orchestration time to the connected subagent, in milliseconds.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1045 "><code>Connected_Subagent_Orchestration_Duration_ms_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1048 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF [AI_Agent_Interaction_Step].[Ai_Agent_Interaction_Step_Type] = 'RELATED_AGENT_STEP' THEN INT(REGEXP_EXTRACT([AI_Agent_Interaction_Step].[Attribute], '"orchestration_latency_ms":(\d+)')) END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1039 "><code>Connected Subagent Session Id</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1042 ">Shows the connected subagent session ID from the handoff step.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1045 "><code>Connected_Subagent_Session_Id_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1048 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF [AI_Agent_Interaction_Step].[Ai_Agent_Interaction_Step_Type] = 'RELATED_AGENT_STEP' THEN REGEXP_EXTRACT([AI_Agent_Interaction_Step].[Attribute], 'related_agent_session_id":"([^"]*)') END</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1039 "><code>Subagent Label</code></td>

            <td data-label="CX Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1042 ">Shows the related subagent label when available; otherwise shows the topic API name.</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1045 "><code>Subagent_Label_clc</code></td>

            <td data-label="Formula" class="slds-cell-wrap" style="vertical-align:top;" headers="d208452e1048 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>IF 
    NOT ISNULL({ FIXED [AI_Agent_Interaction].[AI_Agent_Interaction_Id] : MAX([AI_Agent_Topic].[Master_Label]) })
THEN 
    { FIXED [AI_Agent_Interaction].[AI_Agent_Interaction_Id] : MAX([AI_Agent_Topic].[Master_Label]) }
ELSE 
    [AI_Agent_Interaction].[Topic_API_Name]
END</code></pre>
            </td>

          </tr>
        </tbody>
      </table>