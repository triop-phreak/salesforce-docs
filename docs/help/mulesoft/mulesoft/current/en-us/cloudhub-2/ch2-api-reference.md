---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 97427bb7042368f7210cc37954b0a64e063ee447cf1774bf1e56843b9b0c6470
title: CloudHub 2.0 API Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ch2-api-reference.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ch2-api-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3a89b12c45e94784109f8cbc03692a32317e236a636fc4715139a70bdf634b99
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
keywords: CloudHub 2.0 API, Application Manager API, VPC endpoint, endpoint service, scheduler, TCP
---

# CloudHub 2.0 API Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These tables list CloudHub 2.0 API endpoints grouped by task. Each row names the API the endpoint
belongs to.

<table><colgroup><col> <col></colgroup><thead><tr><th>API</th><th>Base URL</th></tr></thead><tbody><tr><td><p><strong>CloudHub 2.0 API</strong></p></td><td><p><code><a href="https://anypoint.mulesoft.com/runtimefabric/api">https://anypoint.mulesoft.com/runtimefabric/api</a></code></p></td></tr><tr><td><p><strong>Application Manager API</strong></p></td><td><p><code><a href="https://anypoint.mulesoft.com/amc/application-manager/api/v2">https://anypoint.mulesoft.com/amc/application-manager/api/v2</a></code></p></td></tr></tbody></table>

Request parameters, payloads, and responses are in the
[CloudHub 2.0 API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/cloudhub-20-api/)
and the
[Application Manager API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/amc-application-manager/)
on Anypoint Exchange. Authentication, permissions, status codes, and the rate limit are in
[CloudHub 2.0 API](https://docs.mulesoft.com/cloudhub-2/ch2-api).

## Deployments (TCP)

Use these Application Manager API endpoints to deploy and update CloudHub 2.0 applications with
Transmission Control Protocol (TCP) port mappings.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Method</th><th>API</th><th>Endpoint</th><th>Description</th></tr></thead><tbody><tr><td><p><code>POST</code></p></td><td><p>Application Manager</p></td><td><p><code>/organizations/{orgId}/environments/{envId}/deployments</code></p></td><td><p>Deploy an application with TCP port mapping.</p></td></tr><tr><td><p><code>PATCH</code></p></td><td><p>Application Manager</p></td><td><p><code>/organizations/{orgId}/environments/{envId}/deployments/{deploymentId}</code></p></td><td><p>Update an application’s TCP port mapping.</p></td></tr></tbody></table>

For request and response examples, see [Deploy an app with TCP](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-api).

## Private Spaces

Use these CloudHub 2.0 API endpoints to read TCP ports, availability zones, and the Amazon Web
Services (AWS) account ID for a private space.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Method</th><th>API</th><th>Endpoint</th><th>Description</th></tr></thead><tbody><tr><td><p><code>GET</code></p></td><td><p>CloudHub 2.0</p></td><td><p><code>/organizations/{orgId}/privatespaces/{spaceId}/ports?available=true&amp;count=10</code></p></td><td><p>List available TCP ports for a private space.</p></td></tr><tr><td><p><code>GET</code></p></td><td><p>CloudHub 2.0</p></td><td><p><code>/organizations/{orgId}/privatespaces/{spaceId}/azs</code></p></td><td><p>List availability zones for a private space.</p></td></tr><tr><td><p><code>GET</code></p></td><td><p>CloudHub 2.0</p></td><td><p><code>/organizations/{orgId}/privatespaces/{spaceId}/accounts</code></p></td><td><p>Get the AWS account ID for a private space.</p></td></tr></tbody></table>

For more information, see [Deploy an app with TCP](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-api) and
[Set up an outbound Private Link connection](https://docs.mulesoft.com/cloudhub-2/ps-outbound-private-link).

## VPC Endpoints (Private Link)

Use these CloudHub 2.0 API endpoints to manage virtual private cloud (VPC) endpoints from a private
space to a service in AWS.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Method</th><th>API</th><th>Endpoint</th><th>Description</th></tr></thead><tbody><tr><td><p><code>POST</code></p></td><td><p>CloudHub 2.0</p></td><td><p><code>/organizations/{orgId}/privatespaces/{spaceId}/vpces</code></p></td><td><p>Create a VPC endpoint for a private space.</p></td></tr><tr><td><p><code>GET</code></p></td><td><p>CloudHub 2.0</p></td><td><p><code>/organizations/{orgId}/privatespaces/{spaceId}/vpces</code></p></td><td><p>List VPC endpoints for a private space.</p></td></tr><tr><td><p><code>GET</code></p></td><td><p>CloudHub 2.0</p></td><td><p><code>/organizations/{orgId}/privatespaces/{spaceId}/vpces/{vpceId}</code></p></td><td><p>Get VPC endpoint details and provisioning status.</p></td></tr><tr><td><p><code>PATCH</code></p></td><td><p>CloudHub 2.0</p></td><td><p><code>/organizations/{orgId}/privatespaces/{spaceId}/vpces/{vpceId}</code></p></td><td><p>Update a VPC endpoint.</p></td></tr><tr><td><p><code>DELETE</code></p></td><td><p>CloudHub 2.0</p></td><td><p><code>/organizations/{orgId}/privatespaces/{spaceId}/vpces/{vpceId}</code></p></td><td><p>Delete a VPC endpoint.</p></td></tr></tbody></table>

For curl examples, see [Set up an outbound Private Link connection](https://docs.mulesoft.com/cloudhub-2/ps-outbound-private-link).

## Inbound Endpoint Service

Use these CloudHub 2.0 API endpoints to manage the inbound Private Link endpoint service for a
private space. A private space has one endpoint service.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Method</th><th>API</th><th>Endpoint</th><th>Description</th></tr></thead><tbody><tr><td><p><code>POST</code></p></td><td><p>CloudHub 2.0</p></td><td><p><code>/organizations/{orgId}/privatespaces/{privateSpaceId}/endpointservice</code></p></td><td><p>Create the endpoint service.</p></td></tr><tr><td><p><code>GET</code></p></td><td><p>CloudHub 2.0</p></td><td><p><code>/organizations/{orgId}/privatespaces/{privateSpaceId}/endpointservice</code></p></td><td><p>Read the endpoint service and its AWS status.</p></td></tr><tr><td><p><code>PATCH</code></p></td><td><p>CloudHub 2.0</p></td><td><p><code>/organizations/{orgId}/privatespaces/{privateSpaceId}/endpointservice</code></p></td><td><p>Update authorized principals or connected VPC endpoints.</p></td></tr><tr><td><p><code>DELETE</code></p></td><td><p>CloudHub 2.0</p></td><td><p><code>/organizations/{orgId}/privatespaces/{privateSpaceId}/endpointservice</code></p></td><td><p>Delete the endpoint service.</p></td></tr></tbody></table>

For curl examples and response fields, see
[Set up an inbound Private Link connection](https://docs.mulesoft.com/cloudhub-2/ps-inbound-private-link).

## VPNs

Use this CloudHub 2.0 API endpoint to update a virtual private network (VPN). To enable logs, set
`isLogsEnabled` to `true` on each tunnel. Any other value returns `400`.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Method</th><th>API</th><th>Endpoint</th><th>Description</th></tr></thead><tbody><tr><td><p><code>PATCH</code></p></td><td><p>CloudHub 2.0</p></td><td><p><code>/organizations/{orgId}/privatespaces/{spaceId}/connections/{connectionId}/vpns/{vpnId}</code></p></td><td><p>Update a VPN, for example to enable VPN logs.</p></td></tr></tbody></table>

For the request body, see [Enable VPN logs](https://docs.mulesoft.com/cloudhub-2/ps-manage#enable-vpn-logs).

## Transit Gateways

Use this CloudHub 2.0 API endpoint to delete a transit gateway from the organization.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Method</th><th>API</th><th>Endpoint</th><th>Description</th></tr></thead><tbody><tr><td><p><code>DELETE</code></p></td><td><p>CloudHub 2.0</p></td><td><p><code>/organizations/{orgId}/transitgateways/{tgwId}</code></p></td><td><p>Delete a transit gateway from the organization.</p></td></tr></tbody></table>

For the Exchange entry, see the
[delete transit gateway method](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/cloudhub-20-api/minor/1.0/console/method/%234136/).
UI steps are in [Managing Private Spaces](https://docs.mulesoft.com/cloudhub-2/ps-manage).

## Schedulers

Use these endpoints to override or reset a CloudHub 2.0 scheduler without redeploying the
application. The CloudHub schedules API doesn’t return scheduler details for CloudHub 2.0
applications.

> [!NOTE] The schedules topic prints the reset as
> `DELETE /organizations/{organizationId}/environments/{environmentId}/deployments/{deploymentId}/schedulers/{flowName}`
> and doesn’t print the host. Confirm that host in the Application Manager API specification before
> you call it. The property override is `PUT` on the Application Manager API.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Method</th><th>API</th><th>Endpoint</th><th>Description</th></tr></thead><tbody><tr><td><p><code>PUT</code></p></td><td><p>Application Manager</p></td><td><p><code>/organizations/{orgId}/environments/{envId}/deployments/{deploymentId}/schedulers/{flowName}</code></p></td><td><p>Override scheduler properties for a flow.</p></td></tr><tr><td><p><code>DELETE</code></p></td><td><p>Host not printed</p></td><td><p><code>/organizations/{orgId}/environments/{envId}/deployments/{deploymentId}/schedulers/{flowName}</code></p></td><td><p>Reset the scheduler configuration for a flow.</p></td></tr></tbody></table>

For request bodies, see
[Override scheduler properties using the Schedulers API](https://docs.mulesoft.com/cloudhub-2/ch2-manage-schedules#override-scheduler-api).

## Traffic Switching

Use this Application Manager API endpoint to set the percentage of traffic CloudHub sends to a
CloudHub 2.0 deployment during migration.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Method</th><th>API</th><th>Endpoint</th><th>Description</th></tr></thead><tbody><tr><td><p><code>PUT</code></p></td><td><p>Application Manager</p></td><td><p><code>/organizations/{orgId}/environments/{envId}/deployments/{deploymentId}/upgradedata/trafficswitching</code></p></td><td><p>Set <code>switchedTraffic</code> to the percentage of traffic to switch.</p></td></tr></tbody></table>

For the request body and rollout steps, see
[Switch traffic and monitor the migration](https://docs.mulesoft.com/cloudhub-2/ch2-migration-validate-switch).

## Private Space Upgrade

Upgrade a CloudHub 2.0 private space with the
[Upgrade Private Space API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/cloudhub-20-api/minor/1.0/console/endpoint/%232428/)
on Anypoint Exchange. The local docs don’t print the method or path. The upgrade is irreversible.
See [Opt-in early infrastructure upgrades](https://docs.mulesoft.com/cloudhub-2/ch2-patch-updates#opt-in-early-infrastructure-upgrades).

## See Also

- [CloudHub 2.0 API](https://docs.mulesoft.com/cloudhub-2/ch2-api)
