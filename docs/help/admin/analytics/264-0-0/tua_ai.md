---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b5fad7c6aa6e085629853fa244e08d2831e247dc85ec25aff90e310386c79a8
title: Tableau Agent in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a12b0361da07fafe7075a50942526985ad2adf252b3b125edadaeabebac51c48
description: Learn about setting up and using Tableau Agent in Tableau Next. Prepare your data in Data Cloud, then enable Agentforce capabilities and create agents using templates with pre-built agentic capabilities that turn data into insights faster.
products:
  - Tableau Next
release: "264"
---
# Tableau Agent in Tableau Next

Learn about setting up and using Tableau Agent in Tableau Next. Prepare your data in Data Cloud, then enable Agentforce capabilities and create agents using templates with pre-built agentic capabilities that turn data into insights faster.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

Tableau Agent for Tableau Next (formerly known as Agentforce for Analytics) is a collection of pre-built agentic capabilities that enable conversational analytics, deliver proactive insights, and automate data prep and semantic modeling.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Starting in July '26, Agentforce for Analytics is Tableau Agent in Tableau Next, Concierge: Analytics Q&A is conversational analytics, Data Pro is semantic modeling, and Inspector is proactive insights and alerts. As we transition to these new terms, you may see a mix of the new and old terms in our documentation and products.

Conversational Analytics

Business users can ask freeform questions about analytics assets (such as metrics and dashboards) based on a semantic model to get trusted answers from their data in rich text and visualizations.

Data Preparation and Semantic Modeling

Analytics and data stewards can conversationally curate and create semantic objects and analytic assets when authoring a semantic model.

Proactive Intelligence

Business users can conversationally set up alerts to trigger on the conditions they set on the metrics they care about, and receive proactive and intelligent notifications on them.

![Page divider banner](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_agent_divider.png)

## Enable Tableau Agent in Tableau Next

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22114e107">Setup and Enable</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22114e110">AI-Ready Models</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22114e113">Optimize and Test</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setup and Enable" class="slds-cell-wrap" style="vertical-align:top;" headers="d22114e107 ">
              <p><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_ai_concierge_plan.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Plan Your Tableau Agent Implementation in Tableau Next</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Set Up Tableau Agent in Tableau Next</a></p>
            </td>

            <td data-label="AI-Ready Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d22114e110 ">
              <p><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_ai_sm_design.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Design Semantic Models for AI Readiness</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_ai_build_guide.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Make a Semantic Model AI-Ready</a></p>
            </td>

            <td data-label="Optimize and Test" class="slds-cell-wrap" style="vertical-align:top;" headers="d22114e113 ">
              <p><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_ai_optimize_model.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Optimize and Test a Semantic Model</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_testing_smodel.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Test a Semantic Model in Tableau Semantics</a></p>
            </td>

          </tr>
        </tbody>
      </table>

![Page divider banner](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_agent_divider.png)

## Use Tableau Agent in Tableau Next

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22114e227">Semantic Modeling</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22114e230">conversational analytics </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22114e233">Proactive Intelligence</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Semantic Modeling" class="slds-cell-wrap" style="vertical-align:top;" headers="d22114e227 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_semantic_modeler.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Create and Refine Semantic Models with Semantic Modeling (Beta)</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_create_rel_with_einstein.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Create a Relationship with Suggest Relationships</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_desc_gen.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> AI-Generated Descriptions in Semantic Models (Beta)</a>
              </p>
            </td>

            <td data-label="conversational analytics" class="slds-cell-wrap" style="vertical-align:top;" headers="d22114e230 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span>Conversational Analytics in Tableau Agent</a>
              </p>
              <p><a href="https://www.youtube.com/watch?v=pH_iMxPmFqE" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/video_minimap.png" alt="Video Camera image"></span> Tableau Agent Demo</a></p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Ask Questions with Tableau Agent</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_surfaces_questions.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span>Supported Questions and Surfaces for Tableau Agent</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_limitations.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span>Limitations for Conversational Analytics in Tableau Agent</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_bp.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span>Performance Tips for Tableau Agent</a>
              </p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agent_scoping.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span>Set Up Agent Scoping for Tableau Agent</a></p>
            </td>

            <td data-label="Proactive Intelligence" class="slds-cell-wrap" style="vertical-align:top;" headers="d22114e233 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_about.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Use Proactive Intelligence in Tableau Next to Monitor Data and Take Action</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_data_insights.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Assign an Agent to Autonomously Monitor Your Data and Send Insights</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_manual.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Create Email Data Alerts for Metrics</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Get a Custom Data Alert in Slack with Agentforce or Tableau Next MCP</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_edit.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Manage Proactive Data Alerts</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

![Page divider banner](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_agent_divider.png)

## Use Tableau Agent in Slack

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22114e462">Setup and Enable</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22114e465">Use Slack With Agentforce</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setup and Enable" class="slds-cell-wrap" style="vertical-align:top;" headers="d22114e462 ">
              <p><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Enable Slack for Tableau Next</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_conciergeqa_slack.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Enable Tableau Agent in Slack</a></p>
            </td>

            <td data-label="Use Slack With Agentforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d22114e465 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_metric_slack_share.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Work with Tableau Next and Slack</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_slack.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Ask Questions About Shared Metrics and Dashboards in Slack Using
                  Tableau Agent</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

![Page divider banner](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_agent_divider.png)

## Related Data 360 Information

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22114e560">Learn and Prepare</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22114e563"><span>Data 360</span> Resources</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Learn and Prepare" class="slds-cell-wrap" style="vertical-align:top;" headers="d22114e560 ">
              <p><a href="https://trailhead.salesforce.com/content/learn/trails/prepare-your-data-for-ai" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/trailhead_minimap.png" alt="Trailhead image"></span> Prepare Your Data for AI</a></p>
              <p><a href="https://trailhead.salesforce.com/content/learn/modules/data-cloud-powered-agentforce" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/trailhead_minimap.png" alt="Trailhead image"></span> Data Cloud-Powered Agentforce</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Design and Implement Agents</a></p>
            </td>

            <td data-label="Data 360 Resources" class="slds-cell-wrap" style="vertical-align:top;" headers="d22114e563 ">
              <p><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_ai.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Better Together: Data and AI</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_datacloud_tableaunext.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Data to Decisions: Data Cloud and Tableau Next</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&amp;language=en_US" target="_blank"><span style="vertical-align:text-bottom;display:inline-block;"><img style="width:36px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/resources-global/_corporate/images/learning_minimap/help_minimap.png" alt="Book image"></span> Build a Semantic Model</a></p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Semantic Foundations for Agentforce in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_ai_agentforce_foundation.htm&release=264.0.0&type=5)**  
    Build a strong foundation for Agentforce for Analytics success with well-structured, well-designed semantic models.
- **[About Conversational Analytics in Tableau Agent](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&release=264.0.0&type=5)**  
    Tableau Agent with the Data Analysis subagent is a deeply integrated, intelligent layer for conversational analytics, built to meet business users where they work, across Tableau Next, Salesforce, and Slack. Ask Tableau Agent freeform questions about your data, and get answers in the form of rich text and visualizations, grounded in your organization's semantics and business logic.
- **[Analyzing Data with Tableau Agent: Analytics Authoring (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_data_connection_analytics_creation.htm&release=264.0.0&type=5)**  
    When you analyze data with a Tableau Agent, the agent guides you from questions about your data to insights with greater efficiency. Ask business questions in natural language, and the agent discovers the relevant data, determines what assets are required to answer your questions, and creates them as needed.