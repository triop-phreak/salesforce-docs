---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c53ff18c8b50eb4717587fb8b1a567222c2e3fe7d3f616e52f6f634728707367
title: Measure Project Performance with DORA Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_dora_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_dora_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1fbf05b28764de08e801200787245d40e737b9187ef5c46ee0ef07366d5d6649
description: Track your team’s delivery speed and stability by using DevOps Research and Assessment (DORA) metrics in Lifecycle Center. These metrics help you understand how quickly work items move to production and how reliably promotions succeed. You can view metric data for up to 90 days.
products:
  - Salesforce Platform
release: "264"
---
# Measure Project Performance with DORA Metrics

Track your team’s delivery speed and stability by using DevOps Research and Assessment (DORA) metrics in Lifecycle Center. These metrics help you understand how quickly work items move to production and how reliably promotions succeed. You can view metric data for up to 90 days.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not Available in: <strong>Government Cloud Plus</strong>. Contact your Salesforce account executive for more details.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: <strong>EU Operating</strong> Zone. EU Operating zone is a special paid offering that provides an enhanced level of data residency commitment. Lifecycle Center <em>is</em> supported in orgs in the EU that aren’t part of EU OZ, per standard product terms and conditions.</td></tr></tbody></table>

Lifecycle Center supports these DORA metrics:

- Promotions to Production: The number of work items promoted to production during the selected time range.
- Average Lead Time: The average time from the first commit to final promotion to production.
- Change Failure Rate: The percentage of promotions that failed or required a fix.

![DORA metrics in the project record page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-devops_center-264-0-0-production-enus/458e4f65-b64a-4f8d-8105-1fd575b3aea2/devops_center/images/next_gen_devops_center_dora_metrics.png)

## Best Practices for DORA Metrics

Use these recommendations to improve your team’s release lifecycle.

For admins and deployment managers:

- Monitor trends over a time, such as the last 30 days, instead of reacting to single-day spikes.
- If the average lead time increases, check for approval, review, or promotion bottlenecks.
- If the change failure rate increases, improve testing and perform smaller, more frequent promotions.
- If the promotions to production decrease, check pipeline stage blockers.
- Combine metrics with activity history to understand the root causes of promotion failures.

For development teams:

- Keep work items small and focused to reduce average lead time and failure risk.
- Follow commit and review best practices to reduce promotion failures.
- Prioritize fixes for recurring failure causes before increasing promotion volume.

#### See Also

- [Lifecycle Center Analytics](https://help.salesforce.com/s/articleView?id=platform.devops_center_analytics.htm&release=264.0.0&type=5 "Enable the Analytics tab in Lifecycle Center to track and analyze development and productivity metrics. The Analytics tab includes the Agentic Development dashboard, which aggregates Agentforce Vibes activity from the last 30 days and provides analytics about AI-powered code generation, developer productivity, and AI models utilization.")