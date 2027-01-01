---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cba233e8a860a869f9772fabff091c0a16e973fd85f144c233be5afdb18153c7
title: Agentforce Observability Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_agentforce_observability_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_agentforce_observability_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 267dc1b8853938dcbaacb22890fe15635d015b3fa770455faaaa764539d01265
description: Agent Analytics shows you calculated KPIs derived from raw session trace data and log data captured in Data 360. Use these metrics to discover and investigate signals in evals, session traces, intents, large language model (LLM) calls, feedback, and Trust Layer metrics.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agentforce Observability Data Model

Agent Analytics shows you calculated KPIs derived from raw session trace data and log data captured in Data 360. Use these metrics to discover and investigate signals in evals, session traces, intents, large language model (LLM) calls, feedback, and Trust Layer metrics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agentforce Observability is available in Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Salesforce Foundations or <strong>Agentforce 1</strong> Edition. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agent Analytics and Agentforce Session Tracing are available in <strong>Government Cloud Plus</strong> and <strong>Government Cloud Plus Defense</strong>. For availability by feature, see <a href="https://help.salesforce.com/s/articleView?id=005390568&amp;type=1&amp;language=en_US" target="_blank">Agentforce in Government Cloud Available Products and Features</a>.</td></tr></tbody></table>

## Data Model Elements

When Agentforce observability data is captured in Data 360 (see [Set Up Agentforce Observability](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_setup.htm&release=264.0.0&type=5 "Turn on Agentforce Session Tracing, install Agent Analytics, and then turn on optional features only when you need them.")), the data model tracks agent metrics, intents, evaluations, feedback, and generated content. Elements include Data 360 data streams and target Data Lake Objects (DLOs), and a semantic data model (SDM) with:

- Entities such as data model objects (DMOs) and logical views
- Relationships that define the joins and connections among different SDM entities
- Dimensions and measurements

This illustration shows key elements.

**Agentforce Observability Data Model**

![Entity relationship diagram of the Agentforce Observability data model, with session, interaction, orchestration, intent, evaluation, feedback, and generation entities.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/generative_ai_optimize_erd.png)

## Data Model Entities

These entities make up the Agentforce Observability data model. The diagram identifies the primary analytics entities, related physical DMOs, and derived logical views.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76885e138">Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76885e141">DMO / Logical View</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d76885e138 ">Session and identity</td>

            <td data-label="DMO / Logical View" class="slds-cell-wrap" style="vertical-align:top;" headers="d76885e141 ">
              <ul>
                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentsessiondmo-dmo.html" target="_blank">AI Agent Session</a></li>

                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentsessionparticipantdmo-dmo.html" target="_blank">AI Agent Session Participant</a></li>

                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-botdmo-dmo.html" target="_blank">Bot</a></li>

                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-botversiondmo-dmo.html" target="_blank">Bot Version</a></li>

                <li>AI Agent Session Participant Extended (logical view)</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d76885e138 ">Interactions and orchestration</td>

            <td data-label="DMO / Logical View" class="slds-cell-wrap" style="vertical-align:top;" headers="d76885e141 ">
              <ul>
                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentactiondmo-dmo.html" target="_blank">AI Agent Action</a></li>

                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentinteractiondmo-dmo.html" target="_blank">AI Agent Interaction</a></li>

                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentinteractionstepdmo-dmo.html" target="_blank">AI Agent Interaction Step</a></li>

                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentinteractionmessagedmo-dmo.html" target="_blank">AI Agent Interaction Message</a></li>

                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagentsessionlogdmo-dmo.html" target="_blank">AI Agent Session Log</a></li>

                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagenttopicdmo-dmo.html" target="_blank">AI Agent Topic</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d76885e138 ">Intents and evaluations</td>

            <td data-label="DMO / Logical View" class="slds-cell-wrap" style="vertical-align:top;" headers="d76885e141 ">
              <ul>
                <li>AI Agent Intent</li>

                <li>AI Agent Intent Interaction</li>

                <li>AI Agent Intent Quality Score</li>

                <li>AI Agent Intent Tag Association</li>

                <li>AI Agent Interaction Tag Association (logical view)</li>

                <li>AI Agent Moment Relevance Score (logical view)</li>

                <li>AI Agent Moment Tag Association (logical view)</li>

                <li>AI Agent Session Tag Association (logical view)</li>

                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagenttagdmo-dmo.html" target="_blank">AI Agent Tag</a></li>

                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagenttagassociationdmo-dmo.html" target="_blank">AI Agent Tag Association</a></li>

                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagenttagdefinitiondmo-dmo.html" target="_blank">AI Agent Tag Definition</a></li>

                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-aiagenttagdefinitionassociationdmo-dmo.html" target="_blank">AI Agent Tag Definition Association</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d76885e138 ">Quality, feedback, and generation</td>

            <td data-label="DMO / Logical View" class="slds-cell-wrap" style="vertical-align:top;" headers="d76885e141 ">
              <ul>
                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-airetrieverqualitymetricdmo-dmo.html" target="_blank">AI Retriever Quality Metric</a></li>

                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genairesponsegenerationdmo-dmo.html" target="_blank">Gen AI Response Generation</a></li>

                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaicontentqualitycategorydmo-dmo.html" target="_blank">Gen AI Content Quality Category</a></li>

                <li>Categorized Content Quality (logical view)</li>

                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaifeedbackdmo-dmo.html" target="_blank">Gen AI Feedback</a></li>

                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaifeedbackadditionalinfodmo-dmo.html" target="_blank">Gen AI Feedback Additional Info</a></li>

                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaigatewayreqobjrecdmo-dmo.html" target="_blank">Gen AI Gateway Request Object Record</a></li>

                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaigatewayreqobjrecctndmo-dmo.html" target="_blank">Gen AI Gateway Request Object Record Content</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d76885e138 ">Voice calls</td>

            <td data-label="DMO / Logical View" class="slds-cell-wrap" style="vertical-align:top;" headers="d76885e141 ">
              <ul>
                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-voicecalldmo-dmo.html" target="_blank">Voice Call</a></li>

              </ul>
              <p>Included when the Voice Call installation succeeds and you have Service Cloud Voice or
                Native Voice access. Voice Call is added automatically when the Session Tracing Data Model
                is turned on. If you don't have that access or the installation fails, Voice Call appears
                gray as an unmapped object in the semantic data model. </p>
              <p style="margin-bottom:0;">When Voice Call is mapped, it includes <strong class="uicontrol">Created Date</strong>,
                <strong class="uicontrol">Disconnect Reason</strong>, <strong class="uicontrol">ID</strong>, and
                <strong class="uicontrol">Quality Score</strong>.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

For the data model objects that receive the `Observability.Agentforce` tag, and the source of each object, see [Agentforce Observability Tagged Data Model Objects](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agentforce_observability_tagged_dmos.htm&release=264.0.0&type=5 "Salesforce applies the Observability.Agentforce tag to data model objects (DMOs) that exist in the dataspace. Use the tag to grant access to Agentforce Observability data.").

## Calculated Fields

The Agentforce Analytics Foundations semantic layer represents the links among [session tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_data_model.htm&release=264.0.0&type=5 "The Agentforce Session Tracing data model (STDM) is a collection of Data 360 data model objects (DMOs) that contain detailed agent session trace logs. The data model also includes references to every LLM call that the reasoning engine makes to support joins with feedback data or guardrails metrics. Agent Analytics and other observability tools consume this data to provide insights into agent behavior and performance."), interactions, intents, evaluations, and feedback. To explore the data model, in Data 360, go to the Semantic Layer tab and open Agentforce Analytics Foundations.

The semantic layer provides calculated fields for querying session and agent performance data. For example, relate session duration and quality ratings by combining the `Session_Count` and `Average_Session_Duration_clc` measures with the `Quality_Score_clc` dimension. Track weekly or monthly performance trends by combining the `Unique_Sessions_clc` and `Abandonment_Rate_clc` measures with the `Session_Date` dimension.

There are two main types of calculated fields in this data model.

 
| Type | Description |
| --- | --- |
| Measures | Calculated numerical values that quantify agent performance. See [Agentforce Observability Measure Formulas](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_measure_formulas.htm&release=264.0.0&type=5 "These formulas show how Agentforce Observability calculates measures in the Agentforce Analytics Foundations semantic data model. Use them to understand the metrics available for reporting."). |
| Dimensions | Categorical fields for grouping, filtering, and segmenting those measures. See [Agentforce Observability Dimension Formulas](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_dimension_formulas.htm&release=264.0.0&type=5 "These formulas show how Agentforce Observability calculates dimensions in the Agentforce Analytics Foundations semantic data model. Use them to understand the fields available for reporting."). |

Intent-level fields include intent duration and quality scores.

- **[Agentforce Observability Measure Formulas](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_measure_formulas.htm&release=264.0.0&type=5)**  
    These formulas show how Agentforce Observability calculates measures in the Agentforce Analytics Foundations semantic data model. Use them to understand the metrics available for reporting.
- **[Agentforce Observability Dimension Formulas](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_dimension_formulas.htm&release=264.0.0&type=5)**  
    These formulas show how Agentforce Observability calculates dimensions in the Agentforce Analytics Foundations semantic data model. Use them to understand the fields available for reporting.
- **[Agentforce Observability Tagged Data Model Objects](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agentforce_observability_tagged_dmos.htm&release=264.0.0&type=5)**  
    Salesforce applies the Observability.Agentforce tag to data model objects (DMOs) that exist in the dataspace. Use the tag to grant access to Agentforce Observability data.
- **[Customize the Data Model](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agentforce_observability_data_model_customize.htm&release=264.0.0&type=5)**  
    Edit the Service Agent Analytics Extension SDM or Employee Agent Analytics Extension SDM to adapt the standard Agentforce Observability semantic data model to your business process.