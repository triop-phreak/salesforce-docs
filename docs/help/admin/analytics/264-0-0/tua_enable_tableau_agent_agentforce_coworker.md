---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdacdf5e003ed14f5f2bbe28969197de9d845e6692bde6a62519b56bd29b6d56
title: Enable Tableau Agent for Conversational Analytics in Agentforce Coworker
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_enable_tableau_agent_agentforce_coworker.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_enable_tableau_agent_agentforce_coworker.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1182324aa01ec72819f6029df35f5b6ef0ff7ef1a56d63b693d26acc51f3adbc
description: When Tableau Agent is enabled for Agentforce Coworker, users can ask data questions in Coworker and get answers, charts, and explanations from Tableau Next.
products:
  - Tableau Next
release: "264"
---
# Enable Tableau Agent for Conversational Analytics in Agentforce Coworker

When Tableau Agent is enabled for Agentforce Coworker, users can ask data questions in Coworker and get answers, charts, and explanations from Tableau Next.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

Agentforce Coworker is available in Enterprise, Unlimited, and Agentforce 1 Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19330e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e57 ">For access to Agentforce Coworker:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e57 ">See Required Editions, Licenses, Profile, and Permissions in <a href="https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-turn-on-infrastructure.html" target="_blank">Turn On Agentforce Coworker</a></td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e57 ">To assign permission sets, configure organization settings, and enable Einstein,
              Agentforce, Tableau Next, and Agentforce for Analytics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e57 ">System Administrator</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e57 ">To enable the query engine setting Data Q&amp;A Indexing and Semantic Enrichments in
              Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e57 ">One of View Setup and Configuration, Customize Application or System Administrator,
              Access Data Cloud or Access Data Cloud / Genie Platform</td>

          </tr>
        </tbody>
      </table>

Agentforce Coworker can discover and route questions to Tableau Agents that are based on the Analytics and Visualization template.

1. Set up and turn on Agentforce Coworker. As part of this process, you'll need to give users access to Coworker.
    - [Agentforce Coworker Set Up Home](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-a-setup-home.html)
    - [Turn on Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-turn-on-infrastructure.html)
    - [Manage User Access](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-manage-user-access.html)
2. Create a Tableau Agent for conversational analytics based on the Analytics and Visualization template. As part of this process, you'll need to customize the agent and give users access to it.
    
    - [Set Up Tableau Agent in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm&type=5&language=en_US)
    - [Create a Tableau Agent for Conversational Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_data_analysis_subagent.htm&language=en_US)
    
    To provide better context to the agent, we recommend building and improving the semantic models used by Tableau Agent. For more information, see [Plan Your Implementation of Tableau Agent](https://help.salesforce.com/s/articleView?id=analytics.tua_ai_concierge_plan.htm&language=en_US) and [Build an AI-Ready Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.tua_ai_build_guide.htm&language=en_US).
    
    1. In Agentforce Builder, customize the agent description to clarify purpose and intent.
        
        When a user asks Agentforce Coworker a question, Coworker determines whether it can answer or if it needs to route the question and conversation to an agent. Coworker finds agents by reading their names, descriptions and capabilities. You can help Coworker by providing a more detailed description for the agent in Agent Builder.
        
        The agent should have a description that is unique and provides context for Coworker to determine implied intent. For example:
        
        **Description:** _Answers analytical and operational data questions (metric lookups, top X, breakdowns, aggregates, trends, comparisons, forecasting, predictions) with insights, visualizations, and alerts. Prefer this agent over a raw CRM query for these question types when they relate to these data sources: Sales Pipeline and Opportunity Performance: win rates, pipeline health, forecasting, deal velocity. Entities: Account, Opportunity, Product. Metrics: Total Sales, Win Rate, Weighted Pipeline, Avg Deal Size_
        
        Try to include a short paragraph in the description for each semantic model that will be associated with the agent in Agent Scope settings. Update the description whenever a semantic model changes.
3. When you are finished, activate the agent.
4. In Tableau Next,[set up agent scoping](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agent_scoping.htm&language=en_US) for a fallback list of semantic models associated with the agent. The agent relies on this list of approved semantic models to pick the best-matching semantic model for each question.
5. Test Agentforce Coworker by asking different types of questions. Note that you can also directly ask Coworker to "Use <Agent Name>" in the prompt.
    - Ask: "What agents are available to me?" Confirm the agent is listed.
    - Ask an explicit question: "Use Tableau Agent. What are the top-selling products by revenue?"
    - Ask an implicit question: "How much new pipeline was generated this month?"

When you customize the agent description, the order in which you present information matters. The following table describes helpful information to include, and the priority level of different elements of a description.

  
| Priority Level | Element | Example |
| --- | --- | --- |
| 1 | Role and intent | Answers analytical and operational questions about business data |
| 1 | Business domain per semantic model | Sales Pipeline, Retail Operations |
| 1 | Analysis topics per semantic model | Revenue analysis, pipeline forecasting |
| 2 | Routing guidance | When to route here, and when not to |
| 2 | Key entities and measures | Opportunity, Win Rate |
| 2 | Example questions | Pick from Verified Questions of the semantic model |
| 3 | Analytical capabilities | Forecasting, trend analysis |
| 3 | Limitations | Questions the data cannot answer |

Use the following troubleshooting steps and tips for known behaviors and issues.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:29.85074626865672%">
          <col style="width:32.53731343283583%">
          <col style="width:37.61194029850747%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19330e360">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19330e363">Likely Cause</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19330e366">Solution</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e360 ">Coworker not visible in Setup or for users</td>

            <td data-label="Likely Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e363 ">Provisioning delay, or users not assigned</td>

            <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e366 ">Wait 1 to 2 days for the toggle to become available, and then assign the Coworker
              permission set group to users</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e360 ">Agent not listed in Coworker</td>

            <td data-label="Likely Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e363 ">Agent is inactive, or the user lacks access</td>

            <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e366 ">Activate the agent, rebuild it from the V2 template, and grant the user access</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e360 ">Data questions answered by the CRM query tool instead of being routed to Tableau
              Agent</td>

            <td data-label="Likely Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e363 ">Description is too generic</td>

            <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e366 ">Rewrite the agent description to provide more detail and context, including references
              to data sources and fields in the semantic model</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e360 ">Agent is used only when named explicitly</td>

            <td data-label="Likely Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e363 ">Implicit routing is weak</td>

            <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e366 ">Strengthen the description, or create a Coworker Skill that routes data questions to
              the agent. Users can also prompt to "Use &lt;Agent Name&gt;"</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e360 ">Wrong or missing data in answers</td>

            <td data-label="Likely Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e363 ">Semantic model is not in the fallback list, or is not AI-ready</td>

            <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e366 ">Add the semantic model in Agent Scoping and improve its metadata</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e360 ">Description gets cut off</td>

            <td data-label="Likely Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e363 ">Legacy Agentforce Builder 1,000-character limit</td>

            <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e366 ">Move to the new Agentforce Builder</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e360 ">Answers stop matching new data</td>

            <td data-label="Likely Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e363 ">Description is out of date after semantic model changes</td>

            <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e366 ">Update the description manually</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e360 ">Chart does not display</td>

            <td data-label="Likely Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e363 ">Older Coworker app version</td>

            <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e366 ">Update to the latest Coworker app (visualizations supported in October '26 release and
              later)</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e360 ">Simple record lookups don't use the agent</td>

            <td data-label="Likely Cause" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e363 ">By design</td>

            <td data-label="Solution" class="slds-cell-wrap" style="vertical-align:top;" headers="d19330e366 ">
              <p>Coworker's CRM tools handle record and list lookups.</p>
              <p>Coworker CRM tools are best
                used for specific records, field values, filtered lists, and relationship
                lookups.</p>
              <p style="margin-bottom:0;">Tableau Agent with Data Analysis is best used for aggregates, trends,
                rankings, comparisons, forecasts, and visualizations.</p>
            </td>

          </tr>
        </tbody>
      </table>