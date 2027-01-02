---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4ee0307f8d5b9bcc020b3812b399efb5c1f28b9209803610171a835664d4204f
title: Limits in API Manager
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-manager/latest/limits.md
canonical_url: https://docs.mulesoft.com/api-manager/latest/limits
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 36c3fb8c9ba0569003b69b6151fb2a64bc71fa43a63592992d4a57324c88f4ec
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
---
product: API Manager
version: 2.x
is-latest-version: true
keywords: api, instance, manager, limits
---

# Limits in API Manager

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

## API Manager Entity Limits

API Manager limits various entity properties and configurations to ensure optimal performance and
stability.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Limit</th><th>Value</th><th>Notes</th></tr></thead><tbody><tr><td><div><div><p>API Policies per API</p></div></div></td><td><div><div><p>350</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>Group Instance</p></div></div></td><td><div><div><p>500</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>SLA Tiers per API Version</p></div></div></td><td><div><div><p>250</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>SLA Tier Description</p></div></div></td><td><div><div><p>500</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>Automated Policies per API</p></div></div></td><td><div><div><p>50</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>Max Policy Configuration size</p></div></div></td><td><div><div><p>1 MB</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>Total API-level policies size</p></div></div></td><td><div><div><p>10 MB</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>Total environment automated policies size</p></div></div></td><td><div><div><p>5 MB</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>Application URL in contracts</p></div></div></td><td><div><div><p>2048 characters</p></div></div></td><td><div></div></td></tr></tbody></table>

## Control Plane API Rate Limits

Anypoint Platform applies rate limits per client IP address to requests sent to the following API
Manager control plane endpoints. These limits don’t apply to requests sent to your managed API
instances.

When requests from a client IP address exceed an endpoint’s rate limit, Anypoint Platform returns a
429 (Too Many Requests) status code.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Endpoint</th><th>Rate Limit</th><th>Status Code</th></tr></thead><tbody><tr><td><div><div><p><code>/login</code></p></div></div></td><td><div><div><p>30 requests per second</p></div></div></td><td><div><div><p><code>429</code></p></div></div></td></tr><tr><td><div><div><p><code>/api/v1/organizations/{organizationId}/environments/{environmentId}/apis/{apiId}/contracts/{contractId}</code></p></div></div></td><td><div><div><p>600 requests per minute</p></div></div></td><td><div><div><p><code>429</code></p></div></div></td></tr><tr><td><div><div><p><code>/repository/applications/{applicationId}</code></p></div></div></td><td rowspan="3"><div><div><p>120 requests per minute</p></div></div></td><td rowspan="3"><div><div><p><code>429</code></p></div></div></td></tr><tr><td><div><div><p><code>/repository/v2/organizations/{organizationId}/applications/{applicationId}</code></p></div></div></td></tr><tr><td><div><div><p><code>/consumers/api/v1/organizations/{organizationId}/applications/{applicationId}</code></p></div></div></td></tr><tr><td><div><div><p><code>/xapi/v1/organizations/{organizationId}/exchange-policy-templates/{groupId}/{assetId}/{version}/implementations</code></p></div></div></td><td rowspan="2"><div><div><p>120 requests per minute</p></div></div></td><td rowspan="2"><div><div><p><code>429</code></p></div></div></td></tr><tr><td><div><div><p><code>/consumers/api/v1/organizations/{organizationId}/groups/{groupId}/assets/{assetId}/versions/{version}/implementations</code></p></div></div></td></tr></tbody></table>

## API Group Limits

API Manager limits the number of features allowed for each business group.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Limit</th><th>Value</th><th>Notes</th></tr></thead><tbody><tr><td><div><div><p>API Groups per business group</p></div></div></td><td><div><div><p>1200</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>API Group Versions per business group</p></div></div></td><td><div><div><p>1200</p></div></div></td><td><div></div></td></tr><tr><td><div><div><p>API Group Instances per business group</p></div></div></td><td><div><div><p>2000</p></div></div></td><td><div></div></td></tr></tbody></table>

## Upstream Service Limits

API Manager limits the number of upstream services you can expose through a single consumer
endpoint. For the upstream service limits, see
[Omni Gateway Limits and Performance Metrics](https://docs.mulesoft.com/gateway/latest/review-prerequisites#limits).

## API Alert Limits

<table><colgroup><col> <col> <col> <col> <col> <col></colgroup><thead><tr><th>Feature</th><th>Gold</th><th>Platinum</th><th>Titanium</th><th>Integration Starter</th><th>Integration Advanced</th></tr></thead><tbody><tr><td><p><strong>Logs</strong></p></td><td><p>Documented in <a href="https://docs.mulesoft.com/cloudhub/viewing-log-data#log-persistence">Runtime Manager</a></p></td><td><p>Documented in <a href="https://docs.mulesoft.com/cloudhub/viewing-log-data#log-persistence">Runtime Manager</a></p></td><td><p>You receive additional storage that is 10% of the size of purchased storage for indexes for searchable logs. Occupies space per subscription.</p></td><td><p>Documented in <a href="https://docs.mulesoft.com/cloudhub/viewing-log-data#log-persistence">Runtime Manager</a></p></td><td><p>Your logs can occupy as much space as you receive with your pricing package.</p></td></tr><tr><td><p><strong>Searchable Logs</strong></p></td><td><p>Not available</p></td><td><p>Not available</p></td><td><p>You receive additional storage that is 10% of the size of purchased storage for indexes for searchable logs.</p></td><td><p>Not available</p></td><td><p>You receive additional storage that is 10% of the size of purchased storage for indexes for searchable logs.</p></td></tr><tr><td><p><strong>Application Metrics Retention</strong></p></td><td><p>30 days</p></td><td><p>30 days</p></td><td><p>365 days</p></td><td><p>30 days</p></td><td><p>365 days</p></td></tr><tr><td><p><strong>Enhanced API Metrics Retention</strong></p></td><td><p>30 days. The limit for data in the <strong>Client Applications</strong> tab is 1 hour.</p></td><td><p>30 days. The limit for data in the <strong>Client Applications</strong> tab is 1 hour.</p></td><td><p>30 days. Data in the <strong>Client Applications</strong> tab is limited to 1 hour. Data from <code>api_path_metric</code> and <code>api_client_ip_metric</code> tables in advanced mode of custom dashboards is limited to 1 hour.</p></td><td><p>30 days. The limit for data in the <strong>Client Applications</strong> tab is 1 hour.</p></td><td><p>30 days. Data in the <strong>Client Applications</strong> tab is limited to 1 hour. Data from <code>api_path_metric</code> and <code>api_client_ip_metric</code> tables in advanced mode of custom dashboards is limited to 1 hour.</p></td></tr><tr><td><p><strong>Custom Metrics Retention</strong></p></td><td><p>Not available</p></td><td><p>Not available</p></td><td><p>365 days in production environments</p></td><td><p>Not available</p></td><td><p>365 days in production environments</p></td></tr><tr><td><p><strong>Basic Alerts for Servers and Mule apps</strong></p></td><td><p>50 alerts</p></td><td><p>50 alerts</p></td><td><p>50 times the number of production vCores in your organization plus 100</p></td><td><p>6 alerts per server or app</p></td><td><p>10 alerts per server or app</p></td></tr><tr><td><p><strong>Basic alerts for APIs</strong></p></td><td><p>6 alerts per API instance</p></td><td><p>6 alerts per API instance</p></td><td><p>10 alerts per API instance</p></td><td><p>6 alerts per API instance</p></td><td><p>10 alerts per API instance</p></td></tr><tr><td><p><strong>Advanced Alerts</strong></p></td><td><p>Not available</p></td><td><p>Not available</p></td><td><p>20 alerts per parent organization</p></td><td><p>Not available</p></td><td><p>10 alerts per app or API instance</p></td></tr><tr><td><p><strong>Telemetry Exporter Connections</strong></p></td><td><p>Not available</p></td><td><p>Not available</p></td><td><p>10 connections per organization</p></td><td><p>Not available</p></td><td><p>10 connections per organization</p></td></tr><tr><td><p><strong>Log Truncation</strong></p></td><td><p>Maximum of 8 KB per line</p></td><td><p>Maximum of 8 KB per line</p></td><td><p>Maximum of 8 KB per line</p></td><td><p>Maximum of 8 KB per line</p></td><td><p>Maximum of 8 KB per line</p></td></tr></tbody></table>

> [!NOTE] Use a minimum screen resolution of 1024 by 768 pixels.
