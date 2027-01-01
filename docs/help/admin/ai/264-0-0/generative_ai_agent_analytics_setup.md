---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42e8a97cf2cb4f57dc5b3074df746e8b1de6aa5e8e76a209382bf7dea08b45ee
title: Set Up Agentforce Observability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_agent_analytics_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90fd0574417a090566af517e1f28889f76511e5a90820200320ed486e8fb79e3
description: Turn on Agentforce Session Tracing, install Agent Analytics, and then turn on optional features only when you need them.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Set Up Agentforce Observability

Turn on Agentforce Session Tracing, install Agent Analytics, and then turn on optional features only when you need them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agentforce Observability is available in Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Salesforce Foundations or <strong>Agentforce 1</strong> Edition. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Agent Analytics and Agentforce Session Tracing are available in <strong>Government Cloud Plus</strong> and <strong>Government Cloud Plus Defense</strong>. For availability by feature, see <a href="https://help.salesforce.com/s/articleView?id=005390568&amp;type=1&amp;language=en_US" target="_blank">Agentforce in Government Cloud Available Products and Features</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note

Agentforce Observability requires Salesforce Standard Data Model version 1.130 or higher.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note

The Tableau Next permission sets in the following table are required for the original Agent Analytics dashboards only. They aren't required for the new Agent Analytics beta experience, which you open by clicking **Switch to New Analytics**.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d61944e99">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61944e99 ">To install Agent Analytics</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61944e99 ">
              <p>One of these permission combinations:</p>
              <ul>
                <li>System Administrator and Data Cloud Admin permission sets</li>

                <li>Agentforce Service Agent Configuration and Data Cloud Architect permission sets</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61944e99 ">To view and access Agent Analytics (Salesforce Foundations users)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61944e99 ">
              <ul>
                <li>TabNext Limited Consumer</li>

                <li>Data Cloud User</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61944e99 ">To view and access Agent Analytics (Agentforce 1 and Agentforce for X users)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61944e99 ">
              <ul>
                <li>Tableau Next Platform Analyst</li>

                <li>Data Cloud User</li>

              </ul>
              <p>Share the relevant workspaces with users so that dashboards are visible.</p>
              <p style="margin-bottom:0;">Assign <strong class="uicontrol">Tableau Next Standard Consumer</strong> to view customized or
                cloned dashboards. For details, see <a href="https://help.salesforce.com/s/articleView?language=en_US&amp;id=analytics.tua_governance.htm&amp;type=5" target="_blank">Tableau Next Access Governance</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61944e99 ">To view metrics</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61944e99 ">API Enabled permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61944e99 ">To view Observability data</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61944e99 ">
              <p>Create an Allow data access policy for objects with the
                <strong class="uicontrol">Observability.Agentforce</strong> tag (taxonomy Observability, label
                Agentforce). The policy grants access to the tagged data model objects (DMOs).
              </p>
              <p style="margin-bottom:0;">Salesforce adds this tag during data kit provisioning or upgrade. The tag covers the
                DMOs in the Agentforce Analytics and Optimization data kits, and the Feedback, RAG
                Quality Monitoring, and Agent Usage DMOs. The tag doesn't include VoiceCall, Tenant
                Consumption Insights, or custom DMOs. For the tagged objects and the source of each
                object, see <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_agentforce_observability_tagged_dmos.htm&amp;release=264.0.0&amp;type=5" title="Salesforce applies the Observability.Agentforce tag to data model objects (DMOs) that exist in the dataspace. Use the tag to grant access to Agentforce Observability data.">Agentforce Observability Tagged Data Model Objects</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61944e99 ">To ingest CRM data</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61944e99 ">
              <p>Assign the Platform Integration User (PIU) to the <strong class="uicontrol">Data Cloud Salesforce
                  Connector</strong> permission set, and enable that permission set.</p>
              <p style="margin-bottom:0;">The permission set must also have access to each required entity and field, including
                <strong class="uicontrol">View Setup and Configuration</strong>.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Set Up Agentforce Session Tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_setup.htm&release=264.0.0&type=5 "Turn on Agentforce Session Tracing to collect and store, in Data 360, detailed data about agent sessions. By default, Agentforce Session Tracing is off. For orgs with only one dataspace, it’s turned on by default.")

## Turn On Agentforce Session Tracing and Observability Intent Clustering

Turn on Agentforce Session Tracing. Observability Intent Clustering turns on automatically and categorizes user interactions by intent. Then install Agent Analytics, and turn on optional features.

**Agentforce Session Tracing** collects session data and turns on **Observability Intent Clustering**. Clustering uses generative AI to categorize user interactions by intent. Use the categories to spot trends, investigate critical sessions, and understand user needs at scale. For how intents are generated, clustered, and tagged, see [Understand How Intents Are Generated and Clustered](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimize_intent_use.htm&release=264.0.0&type=5 "Review how Agentforce Observability generates, clusters, and tags intents from closed agent sessions.").

1. Confirm that Data Cloud is provisioned and enabled in your Salesforce org, that Einstein is turned on, and that you have an active agent.
2. From Setup, in the Quick Find box, enter Einstein Audit, Analytics, and Monitoring Setup, and then select **Einstein Audit, Analytics, and Monitoring Setup**.
3. If **Agentforce Session Tracing** is off, then turn it on.
    
    Session Tracing provisions the Analytics data model entities used for queries. For details, see [Agentforce Session Tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace.htm&release=264.0.0&type=5 "Agentforce session tracing captures detailed agent interaction data in a unified data model on Data 360. Build dashboards, reports, and queries on this data to derive insights into agent behavior and trends. Take data-driven action while testing, debugging, and monitoring agents in sandbox or production environments.").
    
    **Observability Intent Clustering** turns on automatically.
4. Assign the **Access Agentforce Optimization** and **Data Cloud User** permission sets to users who review sessions and intents.

## Install Agent Analytics

Install the Agent Analytics apps for the agents in your org. The apps report on the session data that Agentforce Session Tracing collects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note

Feedback (thumbs up/down, guardrails) and Knowledge/RAG metrics are optional. See [Turn On Feedback and RAG Metrics](https://help.salesforce.com/s/articleView?id=ai.generative_ai_agent_analytics_setup.htm&release=264.0.0&type=5 "Turn on Feedback and retrieval-augmented generation (RAG) metrics when your dashboards require them. These features provision additional data model objects."). Turn on those features only if you plan to use Feedback or RAG metrics in your dashboards.

1. Make sure that the relevant user permissions are assigned.
2. Assign the Platform Integration User to the **Data Cloud Salesforce Connector** permission set, and enable the permission set.
    
    From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**. Open **Data Cloud Salesforce Connector**, and select **Manage Assignments**. On the **Current Assignments** page, confirm that **Platform Integration User** is listed and that **Active** is selected. If it isn't assigned, add it.
    
    Agent Analytics ingest requires this assignment. On the permission set, enable access for each required entity and field, including **View Setup and Configuration**.
    
    **Platform Integration User Assignment**
    
    ![Current Assignments page for the Data Cloud Salesforce Connector permission set, with Platform Integration User listed and Active selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/generative_ai_agent_analytics_setup_piu_assignment.png)
3. In a sandbox org, activate the Salesforce CRM Connector and its data streams.
    
    Connections are copied from production to the sandbox, but they remain inactive until you activate them. From Data Cloud Setup, select **Salesforce CRM**. Select the dropdown menu next to the Home org connection, and select **Activate**. Then activate the CRM Connector data streams.
    
    For details, see [CRM Connections in a Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_connections_in_a_sandbox.htm&type=5&language=en_US).
4. Verify that you have the latest version of the Salesforce Standard Data Model (version 1.130 or higher) in your Salesforce org (sandbox or production). From Setup, go to **Apps** -> **Packaging** -> **Installed Packages** -> **Salesforce Standard Data Model**. To get the required version, see [this knowledge article](https://help.salesforce.com/s/articleView?id=002234049&type=1&language=en_US) for the install URL for the version you want to install, and then follow the instructions.
5. From Setup, in the Quick Find box, enter Agent Analytics, and then select **Agent Analytics**.
6. Install Service Agent Analytics.
    1. Assign Agentforce Service Agent Configuration permission set.
    2. Select **Install**.
7. Install Employee Agent Analytics.
    1. Confirm that you have system administrator access.
    2. Select **Install**.
8. Install Sales Development Representative (SDR) Analytics. For details, see [Set Up Sales Agent SDR Analytics](https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_analytics_setup.htm&type=5&language=en_US).
9. Refresh the page to verify that installation is complete.

## Turn On Feedback and RAG Metrics

Turn on Feedback and retrieval-augmented generation (RAG) metrics when your dashboards require them. These features provision additional data model objects.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important

Complete these steps only if you want Feedback (thumbs up/down and guardrails) and Knowledge/RAG metrics in Agent Analytics dashboards. Standard Agent Analytics setup doesn't require these features. Turning them on triggers the provisioning of more data model objects (DMOs) and can introduce unnecessary overhead if you don't need these metrics.

1. From Setup, in the Quick Find box, enter Einstein Audit, Analytics, and Monitoring Setup, and then select **Einstein Audit, Analytics, and Monitoring Setup**.
2. Turn on **Audit and Feedback** if it's not turned on.
    
    Audit and Feedback provisions the data model objects (DMOs) in the Analytics data model on which feedback metrics rely. For details, see [Capture Agent Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback.htm&release=264.0.0&type=5 "Collect and store Einstein generative AI audit and feedback data in Data 360 and enhance your generative AI applications with feedback analytics, prompt adjustments, and Einstein Trust Layer functionality such as data masking and toxicity detection.").
3. Under **Audit and Feedback**, turn on **Knowledge/RAG Quality Data and Metrics** if it's not turned on.
    
    This feature measures how well your AI solutions retrieve knowledge from unstructured data sources. For details, see [Monitor Knowledge and Retrieval Quality](https://help.salesforce.com/s/articleView?id=ai.generative_ai_monitor_retrieval.htm&release=264.0.0&type=5 "Monitor knowledge retrieval quality scores for your Agentforce and generative AI solutions in production and sandbox environments. Use Agent Analytics and built-in dashboards and reports to track run-time performance, view trends, and identify areas to improve. Retrieval Augmented Generation (RAG) quality metrics help you identify problem patterns, conduct root cause analysis, and fine-tune your RAG-powered solutions.").
4. If you turned on Analytics separately from Feedback and RAG, reinstall Analytics after you turn on Feedback and RAG.

## Turn On Optional Observability Features

Turn on platform tracing, Agent Optimizer, or Agent Health Monitoring only when you need that capability. Each feature is separate from Session Tracing and from Agent Analytics.

These toggles are on the Einstein Audit, Analytics, and Monitoring Setup page. Leave a toggle off unless you need that feature.

1. From Setup, in the Quick Find box, enter Einstein Audit, Analytics, and Monitoring Setup, and then select **Einstein Audit, Analytics, and Monitoring Setup**.
2. To collect trace data for platform actions, such as Flow and Apex actions, turn on **Agent Platform Tracing**.
    
    For details, see [Agent Platform Tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_trace.htm&release=264.0.0&type=5 "This tracing capability provides comprehensive visibility into the actions and performance of Agentforce Agents, capturing crucial telemetry data across various services. By leveraging Data 360, users can unify this trace data with session information to create detailed reports. These reports are invaluable for monitoring Key Performance Indicators (KPIs), identifying performance bottlenecks, and quickly pinpointing the root cause of issues, ultimately enhancing the reliability and efficiency of Agent implementations.").
3. To analyze sessions, identify common failure modes, and get suggested remediations, turn on **Agent Optimizer in Observability** (Beta).
    
    For details, see [Improve Agent Performance with Agent Optimizer in Observability (Beta)](https://help.salesforce.com/s/articleView?id=ai.generative_ai_optimization_agent_use.htm&release=264.0.0&type=5 "Understand agent performance, identify high-impact problems, investigate their causes, and get suggestions for improving sessions in Agentforce Studio.").
4. To track agent performance in near-real time with metrics, reporting, alerts, and trace logs, turn on **Agent Health Monitoring**.
    
    For details, see [Set Up Agent Health Monitoring](https://help.salesforce.com/s/articleView?id=ai.agent_monitor_health_setup.htm&release=264.0.0&type=5 "Set up Agent Health Monitoring so you can create alerts and get notified when agent performance breaches alert thresholds. Observe agent health status and trends. Rapidly investigate and resolve agent performance issues.").

## Check Observability App Statuses

On the Agent Analytics setup page, review each app's version and installation status.

In the Manage and Monitor section, check the version and installation status for each app, including updates, uninstalls, and reinstalls.