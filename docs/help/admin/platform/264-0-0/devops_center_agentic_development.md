---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4046d97fd57985c94d64d9781940ce4a43d528eaba544f872d4c28c1bf9d70c
title: Access Agentforce Vibes Usage with Agentic Development (Developer Preview)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_agentic_development.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_agentic_development.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 737d6fa8502955098b304d544611881ddfacb4d84afb265c1d79b4f3579e84f7
description: To track and analyze Agentforce Vibes data, enable the Agentic Development dashboard. The dashboard aggregates Agentforce Vibes activity from the last 30 days and provides analytics about AI-powered development, developer productivity metrics, and AI model utilization. Admins can filter data and analytics by Org Type or by a specific model.
products:
  - Salesforce Platform
release: "264"
---
# Access Agentforce Vibes Usage with Agentic Development (Developer Preview)

To track and analyze Agentforce Vibes data, enable the Agentic Development dashboard. The dashboard aggregates Agentforce Vibes activity from the last 30 days and provides analytics about AI-powered development, developer productivity metrics, and AI model utilization. Admins can filter data and analytics by Org Type or by a specific model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren't part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/images/icon_note.png)

Note Customer is responsible for confirming that its use of this feature meets applicable legal requirements, including privacy and security laws and regulations.

## Prerequisites

Agentic Development analytics require Agentforce Vibes activity in the last 30 days. Developer activity appears in the dashboard only if you’ve already installed the Agentforce Vibes Extension, and activity can take up to 24 hours to appear after it records a session.

## Evaluate Agentic Development Insights

The dashboard sorts insights into these sections.

**AI-Powered Development and Productivity**

See how Agentforce Vibes tools drive code generation and developer productivity through these metrics.

 
| METRIC | Details |
| --- | --- |
| Accepted Lines of Code (LOC) | The number of AI-generated LOC approved, used, or accepted by developers. |
| Acceptance Rate | The percentage of AI-generated LOC accepted by developers out of all AI-generated LOC. |
| Est. Hours Saved | An estimate of development time saved per accepted LOC. This number is based on the industry-standard productivity benchmark of two minutes saved per accepted LOC. |
| Active Developers | The total number of active developers over the last 30 days. |

Below these metrics, you can find a chart that displays AI activity and output over time. The chart tracks the total number of generated LOC, the number of accepted LOC, and the total number of Agentforce Vibes requests over the last 30 days.

This section also includes a chart that measures adoption velocity by comparing the number of active developers over four one-week periods.

**Org Activity**

The charts in this section summarize org-level data to help you identify the most active orgs.

The Top Orgs by Requests chart displays the orgs with the most requests to Agentforce Vibes over the last 30 days. The Top Orgs by Accepted LOC chart identifies the five orgs with the highest number of accepted LOC over the same period.

**AI Token and Model Usage**

In this section, evaluate token consumption, model efficiency, and accepted LOC output. The top of the section displays the total number of tokens used, the average number of tokens spent per request to Agentforce Vibes, and the total number of tokens spent per accepted LOC, all over the last 30 days. Next to each of these three metrics, you can see how data from the last 30 days compares to data from the preceding 30-day period.

Under those three metrics is a chart that displays the number of tokens used by different AI models. In the adjacent chart, you can also see the number of accepted LOC by your five most-used models.

In the Model Usage Details section, you can access granular insights on token use and AI-powered code generation broken down by different models.

**User Activity**

Optionally, you can generate the User Activity section to see user-level insights on developer productivity, AI code generation, and token use. This feature is disabled by default, and only users with the Lifecycle Center Admin permission can enable it as follows.

1. In the Lifecycle Center Home page, find the Connect to Version Control section. Next to Features & Integrations, click **Manage**.
2. Click the toggle to enable Developer-Level Insights (Developer Preview).
3. Once enabled, users with the Lifecycle Center Developer-Level Insights permission can see User Activity in the Agentic Development dashboard.

#### See Also

- [Lifecycle Center Analytics](https://help.salesforce.com/s/articleView?id=platform.devops_center_analytics.htm&release=264.0.0&type=5 "Enable the Analytics tab in Lifecycle Center to track and analyze development and productivity metrics. The Analytics tab includes the Agentic Development dashboard, which aggregates Agentforce Vibes activity from the last 30 days and provides analytics about AI-powered code generation, developer productivity, and AI models utilization.")