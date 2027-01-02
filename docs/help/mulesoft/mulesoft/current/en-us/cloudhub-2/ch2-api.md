---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 06673834894e2c6126539ed1ad5401f227ac1593bd633c415e0b55a31ec7f310
title: CloudHub 2.0 API
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ch2-api.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ch2-api
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 72f6f84b3ea154784109ead1fcb5565d9d68b9a303e2e7615b5f58ac729a02bc
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
keywords: CloudHub 2.0 API, Application Manager API, bearer token, private space, VPC endpoint
---

# CloudHub 2.0 API

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use the CloudHub 2.0 API and the Application Manager API to manage infrastructure and applications
deployed to CloudHub 2.0.

- The CloudHub 2.0 API manages private-space infrastructure, including Amazon Web Services (AWS)
  virtual private cloud (VPC) endpoints and virtual private networks (VPNs).

- The Application Manager API manages application deployments in an environment, including
  Transmission Control Protocol (TCP) listeners and schedulers.

These APIs don’t manage resources deployed to CloudHub. For CloudHub resources, use the
[CloudHub API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/cloudhub-api/)
on Anypoint Exchange.

To deploy and manage CloudHub 2.0 applications from the command line without calling these HTTP
APIs, use [Anypoint CLI commands for CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-cli).

## Choose the CloudHub 2.0 API or the Application Manager API

Send CloudHub 2.0 infrastructure calls to the CloudHub 2.0 API. Send CloudHub 2.0 application calls
to the Application Manager API. Both APIs accept and return JSON, and both require a bearer token.
They use different base URLs.

The table maps each API to the CloudHub 2.0 resources it manages. Append the operation path in
[CloudHub 2.0 API Reference](https://docs.mulesoft.com/cloudhub-2/ch2-api-reference) to the base URL for that API. Request and response
schemas are on Anypoint Exchange:
[CloudHub 2.0 API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/cloudhub-20-api/)
and
[Application Manager API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/amc-application-manager/).

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>API</th><th>Manages</th><th>Base URL</th></tr></thead><tbody><tr><td><p>CloudHub 2.0 API</p></td><td><p>Private spaces, outbound VPC endpoints, the inbound endpoint service, VPN settings, and transit gateways</p></td><td><p><code><a href="https://anypoint.mulesoft.com/runtimefabric/api">https://anypoint.mulesoft.com/runtimefabric/api</a></code></p></td></tr><tr><td><p>Application Manager API</p></td><td><p>Application deployments, TCP port mappings, scheduler property overrides, and migration traffic switching</p></td><td><p><code><a href="https://anypoint.mulesoft.com/amc/application-manager/api/v2">https://anypoint.mulesoft.com/amc/application-manager/api/v2</a></code></p></td></tr></tbody></table>

A private-space path such as `/organizations/<ORG_ID>/privatespaces/<PRIVATE_SPACE_ID>/vpces`
belongs on the CloudHub 2.0 API base URL. A deployment path such as
`/organizations/<ORG_ID>/environments/<ENV_ID>/deployments` belongs on the Application Manager API
base URL.

## Choose a CloudHub 2.0 API Task

Match the CloudHub 2.0 task to one API, then open the procedure page for the request body and
response fields. Amazon Web Services (AWS) Private Link, TCP listeners, VPN logs, schedulers, and
migration traffic switching each have a procedure page.
[CloudHub 2.0 API Reference](https://docs.mulesoft.com/cloudhub-2/ch2-api-reference) lists the HTTP method and path.

The table names the API and the procedure for each task.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Task</th><th>API</th><th>Procedure</th></tr></thead><tbody><tr><td><p>List available TCP ports, availability zones, or the AWS account ID, then deploy or update an application with a TCP port mapping</p></td><td><p>CloudHub 2.0 API for port, zone, and account reads. Application Manager API for deploy and update</p></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ch2-deploy-api">Deploy an app with TCP</a></p></td></tr><tr><td><p>Create, list, get, update, or delete an outbound VPC endpoint</p></td><td><p>CloudHub 2.0 API</p></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ps-outbound-private-link">Set up an outbound Private Link connection</a></p></td></tr><tr><td><p>Create, read, update, or delete the inbound endpoint service</p></td><td><p>CloudHub 2.0 API</p></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ps-inbound-private-link">Set up an inbound Private Link connection</a></p></td></tr><tr><td><p>Enable VPN logs on an existing VPN</p></td><td><p>CloudHub 2.0 API</p></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ps-manage#enable-vpn-logs">Enable VPN logs</a></p></td></tr><tr><td><p>Delete a transit gateway from the organization</p></td><td><p>CloudHub 2.0 API</p></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ch2-api-reference#delete-a-transit-gateway">Delete a transit gateway</a></p></td></tr><tr><td><p>Upgrade a private space</p></td><td><p>CloudHub 2.0 API</p></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ch2-patch-updates#opt-in-early-infrastructure-upgrades">Opt-in early infrastructure upgrades</a></p></td></tr><tr><td><p>Override scheduler properties, or reset a scheduler to the application configuration</p></td><td><p>Application Manager API for the property override. The reset call’s host isn’t printed in the schedules topic</p></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ch2-manage-schedules#override-scheduler-api">Override scheduler properties</a></p></td></tr><tr><td><p>Set the percentage of traffic CloudHub sends to a CloudHub 2.0 deployment during migration</p></td><td><p>Application Manager API</p></td><td><p><a href="https://docs.mulesoft.com/cloudhub-2/ch2-migration-validate-switch">Switch traffic and monitor the migration</a></p></td></tr></tbody></table>

An outbound VPC endpoint lets the private space call a service in AWS. An inbound endpoint service
lets your AWS VPC call applications in the private space. Those are different resources and
different paths.

## Authenticate and Collect Identifiers

Every CloudHub 2.0 API call and every Application Manager API call requires a bearer token. The
token owner must have permission for that resource. Paths also require the organization ID, plus the
environment ID, private space ID, or deployment ID that the operation targets.

Complete these steps before you call an operation.

1.  Get a bearer access token for the Anypoint Platform organization. Follow
    [get a bearer token with an Anypoint identity](https://docs.mulesoft.com/access-management/saml-bearer-token) or
    [get a bearer token with an external identity](https://help.salesforce.com/s/articleView?id=001115323&type=1).

2.  Read the organization ID from Access Management `GET /api/me`. The operation is the
    [`/api/me` method](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/access-management-api/minor/1.0/console/method/%234250)
    on the
    [Access Management API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/access-management-api/minor/1.0/pages/home/).

3.  When the path includes an environment, read the environment ID from
    `GET /api/organizations/<ORG_ID>/environments`. The operation is the
    [`/api/organizations/{orgId}/environments` method](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/access-management-api/minor/1.0/console/method/%234762)
    on the Access Management API.

4.  Take the private space ID or deployment ID from Anypoint Runtime Manager, or from the response
    of the call that created that resource.

The table defines the placeholders in the examples on this page and in CloudHub 2.0 API Reference.
Replace each placeholder, including the angle brackets, with your value.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Placeholder</th><th>Identifies</th><th>Source</th></tr></thead><tbody><tr><td><p><code>&lt;TOKEN&gt;</code></p></td><td><p>Bearer access token</p></td><td><p>Anypoint identity or external identity token request</p></td></tr><tr><td><p><code>&lt;ORG_ID&gt;</code></p></td><td><p>Anypoint Platform organization</p></td><td><p>Access Management <code>GET /api/me</code></p></td></tr><tr><td><p><code>&lt;ENV_ID&gt;</code></p></td><td><p>Environment that contains the deployment</p></td><td><p>Access Management <code>GET /api/organizations/&lt;ORG_ID&gt;/environments</code></p></td></tr><tr><td><p><code>&lt;PRIVATE_SPACE_ID&gt;</code></p></td><td><p>CloudHub 2.0 private space</p></td><td><p>Anypoint Runtime Manager</p></td></tr><tr><td><p><code>&lt;DEPLOYMENT_ID&gt;</code></p></td><td><p>CloudHub 2.0 application deployment</p></td><td><p>Anypoint Runtime Manager, or the response from deploy</p></td></tr></tbody></table>

Grant the permission in Access Management before you call the API.
[Assigning permissions](https://docs.mulesoft.com/cloudhub-2/ps-assign-permissions) describes how to grant a permission to a user or a
team.

- To create or manage a private space, a VPC endpoint, the inbound endpoint service, a VPN, or a
  transit gateway, assign the CloudHub Network Administrator permission.

- To deploy an application in Anypoint Runtime Manager or with the Application Manager API, assign
  the Create Applications permission.

- To view schedules for a CloudHub 2.0 application, also assign the Exchange Viewer permission on
  the business organization that owns the application asset.

- To switch migration traffic from CloudHub to CloudHub 2.0, assign the CloudHub Network
  Administrator permission. Without that permission, traffic switching fails.

## Call the APIs with curl

Use curl, or any HTTP client that can set the same method, URL, and headers. Send
`Authorization: Bearer <TOKEN>` on every call. Send `Content-Type: application/json` when the call
includes a JSON body. A `GET` without a body doesn’t use `Content-Type`.

### List VPC Endpoints for a Private Space

This `GET` lists outbound VPC endpoints for one CloudHub 2.0 private space. Run it to confirm the
bearer token, organization ID, and private space ID before you create or change endpoints. The
create, update, and delete commands are in
[Set up an outbound Private Link connection](https://docs.mulesoft.com/cloudhub-2/ps-outbound-private-link).

```bash
curl -X GET \
  "https://anypoint.mulesoft.com/runtimefabric/api/organizations/<ORG_ID>/privatespaces/<PRIVATE_SPACE_ID>/vpces" \
  -H "Authorization: Bearer <TOKEN>"
```

A successful list returns HTTP `200` and a JSON array. Each object is one VPC endpoint. Pass
`vpceId` on the get, update, and delete paths for that endpoint. This response shows two endpoints
in `us-east-1`:

```json
[
  {
    "name": "S3-Global",
    "vpceId": "ec6a2988-5529-4fac-9262-9b9962ce0b50",
    "serviceName": "com.amazonaws.s3-global.accesspoint",
    "serviceRegion": "us-east-1",
    "serviceOwner": "amazon",
    "azIds": ["use1-az1", "use1-az2"]
  },
  {
    "name": "Custom Service",
    "vpceId": "fc5c9c55-d943-4383-88ac-cc2b51446d54",
    "serviceName": "com.amazonaws.vpce.us-east-1.vpce-svc-03cef49533264d928",
    "serviceRegion": "us-east-1",
    "serviceOwner": "055970264539",
    "azIds": ["use1-az1"]
  }
]
```

`name`, `serviceName`, `serviceRegion`, and `serviceOwner` identify the AWS service. `azIds` lists
the availability zone IDs attached to the endpoint.

## Handle HTTP Status Codes and the Rate Limit

The CloudHub 2.0 API allows 15 requests per second for each remote IP address. Above that rate, the
API returns HTTP `429`. Wait briefly, then send the same request again.
[Limits in CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-limits) records this rate limit with the other CloudHub 2.0 limits.
This page doesn’t state a rate limit for the Application Manager API. Confirm that limit in the
Application Manager API specification on Anypoint Exchange.

The table lists the HTTP status codes these APIs return and what to do next. A resource can add a
code that applies only to that resource. Creating an inbound endpoint service returns `201`,
deleting it returns `204`, and a second create on the same private space returns `400`. Those cases
are in [Set up an inbound Private Link connection](https://docs.mulesoft.com/cloudhub-2/ps-inbound-private-link).

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Status Code</th><th>Cause</th><th>What to Do</th></tr></thead><tbody><tr><td><p><code>200</code></p></td><td><p>The call succeeded</p></td><td><p>Read the JSON body</p></td></tr><tr><td><p><code>201</code></p></td><td><p>The API created the resource</p></td><td><p>Read the <code>Location</code> header for the new resource URL</p></td></tr><tr><td><p><code>204</code></p></td><td><p>The API deleted the resource and returned no body</p></td><td><p>Treat the delete as complete</p></td></tr><tr><td><p><code>400</code></p></td><td><p>The request body or query is invalid</p></td><td><p>Correct the body or query. Read the JSON <code>message</code> field for the reason</p></td></tr><tr><td><p><code>401</code></p></td><td><p>The bearer token is missing or rejected</p></td><td><p>Request a new token and send it in the <code>Authorization</code> header</p></td></tr><tr><td><p><code>403</code></p></td><td><p>The token owner lacks permission for the resource</p></td><td><p>Assign CloudHub Network Administrator for private-space calls, or Create Applications for deployments, then retry</p></td></tr><tr><td><p><code>404</code></p></td><td><p>The ID doesn’t match a resource the token can access</p></td><td><p>Check <code>&lt;ORG_ID&gt;</code>, <code>&lt;ENV_ID&gt;</code>, <code>&lt;PRIVATE_SPACE_ID&gt;</code>, or <code>&lt;DEPLOYMENT_ID&gt;</code></p></td></tr><tr><td><p><code>429</code></p></td><td><p>The caller sent more than 15 requests per second from one IP address to the CloudHub 2.0 API</p></td><td><p>Wait briefly, then send the same request again</p></td></tr><tr><td><p><code>500</code></p></td><td><p>The API failed while processing the call</p></td><td><p>Read the JSON <code>message</code> field</p></td></tr></tbody></table>

A failed call returns a JSON body with a `message` string. The text of `message` is the reason for
that failure:

```json
{
  "message": "Some error message."
}
```

## See Also

Related topics for the CloudHub 2.0 API and the Application Manager API:

- [CloudHub 2.0 API Reference](https://docs.mulesoft.com/cloudhub-2/ch2-api-reference)

- [CloudHub 2.0 API on Anypoint Exchange](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/cloudhub-20-api/)

- [Application Manager API on Anypoint Exchange](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/amc-application-manager/)

- [Access Management API](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/access-management-api/)

- [Deploy an app with TCP](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-api)

- [Set up an outbound Private Link connection](https://docs.mulesoft.com/cloudhub-2/ps-outbound-private-link)

- [Set up an inbound Private Link connection](https://docs.mulesoft.com/cloudhub-2/ps-inbound-private-link)

- [Manage app schedules](https://docs.mulesoft.com/cloudhub-2/ch2-manage-schedules)

- [Limits in CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-limits)

- [Assigning permissions](https://docs.mulesoft.com/cloudhub-2/ps-assign-permissions)
