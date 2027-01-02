---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0abd5134473925f4977d34fd56d2f2af983aab24b06e3f2de703b5d51cdd75ef
title: View Token Usage and Model Proxy Metrics
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-fabric/model-proxy-token-reports.md
canonical_url: https://docs.mulesoft.com/agent-fabric/model-proxy-token-reports
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a8377c01dbb9d5b942fe8a5ccf32e8996dfc7a36f8ac1f24eb5e003a06a7fce5
description: MuleSoft Documentation Site
products:
  - Agent Fabric
latest: true
---
---
product: Agent Fabric
---

# View Token Usage and Model Proxy Metrics

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Token Usage reports and API Manager insights help you monitor how your model proxies consume
resources and perform over time. Token Usage reports show the number of API tokens consumed per
model, broken down by business group or application. The API Manager LLM Summary page provides
hourly metrics including request volume, policy violations, errors, and average response time. For
deeper analysis, you can build custom dashboards in Anypoint Monitoring.

> [!NOTE] Automate token usage reporting using the MuleSoft MCP Platform Server. For details, see
> [fetch\_cost\_instances](https://docs.mulesoft.com/mulesoft-mcp-server/reference-mcp-tools-platform#fetch-cost-instances)
> and
> [fetch\_cost\_instance\_timeseries](https://docs.mulesoft.com/mulesoft-mcp-server/reference-mcp-tools-platform#fetch-cost-instance-timeseries)
> in the MuleSoft MCP Platform Server Tool Reference.

## View Token Usage Reports for Model Proxies

With Token Usage reports, you can view the amount of API tokens each Model Proxy uses for individual
models.

> [!NOTE] To limit token usage, apply the
> [LLM Token Based Rate Limit Policy](https://docs.mulesoft.com/gateway/latest/policies-included-llm-token-rate-limit) to
> your Model Proxy.

To view token usage reports:

1.  In Anypoint Platform, click your Anypoint Platform profile icon (with your initials).

2.  Click **Usage Reports**.

3.  Select **Model Proxy** for **Product**.

4.  Filter between **Usage by Business Group** and **Usage by Application** to see how tokens are
    consumed.

To learn more about Usage Reports, see [Usage Reports](https://docs.mulesoft.com/usage-home/usage-reports).

> [!NOTE] Gemini models use reasoning tokens. This number is included in **Total tokens** but isn’t
> individually listed.

## View Model Proxy Metrics in API Manager

The API Manager LLM Summary page provides these metrics for your Model Proxy:

- Total requests per hour

- Total policy violations per hour

- Total errors per hour

- Average response time per hour

To view the LLM Summary page for a Model Proxy:

1.  From API Manager, click **Model Proxies**.

2.  Click the name of the Model Proxy you want to view.

To view more detailed metrics and build custom dashboards, click **View more metrics in Anypoint
Monitoring dashboard**.
