---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2f18b630b63010b0c0f126ca1a107df87a1e8c9c5aa2268c28f2c4c78afbd395
title: vCore Pricing Usage and Rates
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/usage-home/vcore-pricing-usage-and-rates.md
canonical_url: https://docs.mulesoft.com/usage-home/vcore-pricing-usage-and-rates
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f475e661119eb4740baa457f269606c0caba1314b0fe63308f0519106da387c9
description: MuleSoft Documentation Site
products:
  - Usage Reports
latest: true
---
---
product: Usage Reports
keywords: vcore usage, cloudhub vcore, runtime fabric usage, usage reports, pricing rates
---

# vCore Pricing Usage and Rates

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

vCore pricing tracks core-based consumption for Mule Runtime and related API capabilities.

## Subscription Plan

The available usage types depend on your Anypoint pricing plan.

<table><colgroup><col> <col></colgroup><thead><tr><th>Subscription Plan</th><th>Available Usage Types</th></tr></thead><tbody><tr><td><p>Integration Gold Edition, Integration Platinum Edition, Integration Titanium Edition</p></td><td><p>Production Cores/vCores, Pre-production Cores/vCores, API Manager Pre-Production, API Manager Production, APIs Under Governance, API calls through Omni/Flex Gateway, Anypoint MQ API request, Object Store API request</p></td></tr></tbody></table>

## Usage Types

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Product</th><th>Metric Description</th><th>Usage Details</th></tr></thead><tbody><tr><td rowspan="5"><p>Mule Runtime</p></td><td><p>vCore Usage in Production: Virtual processing capacity allocated to run Mule applications and APIs in Production environments.</p></td><td><p>Calculated based on the peak allocated virtual cores assigned to CH and CH2.0’s active application workers in Production.</p></td></tr><tr><td><p>vCore Usage in Pre-Production: Virtual processing capacity allocated to run Mule applications and APIs in non-production environments (for example, Sandbox, QA, Staging, and Development).</p></td><td><p>Calculated based on the peak allocated virtual cores assigned to CH and CH2.0’s active application workers in non-production environments.</p></td></tr><tr><td><p>Cluster capacity: A set of workers or nodes that act as a single deployment target for a given Runtime Fabric instance.</p></td><td><p>Allocatable CPU capacity of each node within the Runtime Fabric instance.</p></td></tr><tr><td><p>CPU Limit (Millicores): Maximum amount of CPU resources a worker node in Runtime Fabric can use.</p></td><td><p>The amount of CPU usage is aggregated over a specific period of time, such as an hour or a day. The CPU limit configuration of each application is summarized at each environment ID, then at each business group, and then at the root organization ID for preproduction (sandbox) and production environment types separately.</p></td></tr><tr><td><p>CPU Reserve (Millicores): A guaranteed minimum amount of CPU resources allocated to a worker node in the Runtime Fabric instance.</p></td><td><p>CPU reserve is aggregated by calculating the total amount of CPU resources allocated by the user to reserve for applications within the cluster or Runtime Fabric instance.</p></td></tr><tr><td><p>API Manager</p></td><td><p>API instances: API instances in production, preproduction, and unclassified APIs (not associated with an environment) that are managed by API Manager after they are created using add, promote, or import options.</p></td><td><p>API instances remain under management until they are deleted. Instances of API Manager are aggregated using a Max Concurrent model with three separate metrics for production, preproduction, and unclassified (APIs that aren’t associated with an environment).</p></td></tr><tr><td><p>API Governance</p></td><td><p>API under Governance: APIs identified by the selection criteria of at least one of the governance profiles.</p></td><td><p>If an API is governed, all versions of that API are considered one governed API. Instances of API Governance are aggregated using a Max Concurrent model. The usage for a month is the highest number of APIs governed in a single given hour during a month.</p></td></tr><tr><td><p>Omni Gateway</p></td><td><p>Omni Gateway API call: Any access request received by Omni Gateway regardless of whether the response to the request is successful.</p></td><td><p>Omni Gateway requests are aggregated as a total of all requests during a month.</p></td></tr><tr><td rowspan="3"><p>LLM Proxy</p></td><td><p>Prompt tokens: Number of tokens an LLM Proxy in the prompts an LLM Proxy sends to a specific LLM Model.</p></td><td><p>These tokens are the sum of all prompt tokens a specific LLM Proxy sends to a specific LLM Model during a month. A prompt sent to an LLM Proxy are considered an Omni Gateway API call and count towards the Omni Gateway API call metric.</p></td></tr><tr><td><p>Completion tokens: Number of tokens in the responses that an LLM Proxy receives from a specific LLM Model.</p></td><td><p>These tokens are the sum of all response tokens a specific LLM Proxy receives from a specific LLM Model during a month.</p></td></tr><tr><td><p>Total tokens: Total number of tokens used in interactions between an LLM Proxy and a specific LLM Model.</p></td><td><p>Some LLM Providers, such as Gemini, use thinking tokens. Total tokens are the sum of prompt tokens, completion tokens, and thinking tokens if applicable.</p></td></tr><tr><td><p>Anypoint MQ</p></td><td><p>Anypoint MQ API request: A request made to retrieve one or more messages from the Anypoint MQ APIs.</p></td><td><p>Anypoint MQ uses API requests to calculate billing. Anypoint MQ API requests are calculated in the aggregate across all environments (including production, pre-production, sandbox, and design). Anypoint MQ API requests are available via API and aggregated on usage reports.</p></td></tr><tr><td><p>Object Store</p></td><td><p>Object Store API request: A request made to retrieve one or more messages from the Object Store APIs as further defined in the Object Store documentation.</p></td><td><p>Each Object Store API request includes up to 100 KB of data. Object Store API requests over 100 KB count as multiple requests with no fractional units. Object Store API requests are available via API and aggregated on usage reports.</p></td></tr><tr><td><p>DataGraph</p></td><td><p>DataGraph orchestration: An API request made by Anypoint DataGraph to the source APIs to get data for the GraphQL API request made to Anypoint DataGraph.</p></td><td><p>Orchestrations are not currently aggregated on usage reports.</p></td></tr></tbody></table>

## CloudHub vCore Usage

MuleSoft samples vCore usage every hour and uses the peak hourly value to calculate the daily and
monthly maximum:

- **Hourly**: Peak vCore consumption captured each hour

- **Daily**: Highest hourly peak within the day

- **Monthly**: Highest hourly peak within the month

MuleSoft calculates production and preproduction vCore usage separately by using this same
peak-rollup model.

For CloudHub 2.0 applications with HPA enabled, an application can scale beyond its guaranteed base
allocation, so **vCore Peak** can exceed **vCore Min** during scaling events. Conversely, **vCore
Min** can be higher than **vCore Peak** when the guaranteed base allocation exceeds actual
consumption during the selected time period.

HPA is available to customers on the new pricing and packaging model.

## Mule Runtime vCore Usage Cards

These cards summarize peak CloudHub vCore usage in production and preproduction for the selected
reporting period.

### Maximum CloudHub vCore Usage in Production

This card shows the highest peak cloud vCore consumption across CloudHub (CH1) and CloudHub 2.0
(CH2) applications in production for the selected month. It includes the UTC date and time when the
peak occurred, which reflects a true peak in consumption rather than an average.

### Maximum CloudHub vCore Usage in Preproduction

This card shows the highest peak cloud vCore consumption across CloudHub (CH1) and CloudHub 2.0
(CH2) applications in preproduction for the selected month. It includes the UTC date and time when
the peak occurred, which helps you accurately track and attribute usage spikes.

## See Also

- [Usage Reports](https://docs.mulesoft.com/usage-home/usage-reports)

- [Usage-Based Pricing: Usage and Rates](https://docs.mulesoft.com/usage-home/usage-metrics)
