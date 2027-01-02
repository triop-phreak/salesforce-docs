---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3cb4af5cffcea6bf6e0b67c803d3dd6906d34139c790deb1b97aed5eb179c7b6
title: Setting Up an Inbound Private Link Connection
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ps-inbound-private-link.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ps-inbound-private-link
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 80291b042c44efa798e8a56daa52201f498fca1af68588ad32e1f94a51b71f19
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
---

# Setting Up an Inbound Private Link Connection

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

With AWS PrivateLink you can reach the Mule applications deployed in your CloudHub 2.0 private space
privately from your own AWS accounts, without traversing the public internet. An inbound Private
Link connection publishes your private space’s internal Network Load Balancer (NLB) as an AWS
endpoint service. You then create interface VPC endpoints in your own VPCs or private spaces that
connect to that endpoint service, so traffic reaches your private-space apps over the AWS network at
OSI layer 4.

Unlike an [outbound Private Link connection](https://docs.mulesoft.com/cloudhub-2/ps-outbound-private-link), where the private space
consumes an AWS-hosted service, an inbound connection makes the private space the provider. MuleSoft
owns the endpoint service, and you own the consuming VPC endpoints or the VPC endpoint in the
consumer private space.

> [!NOTE] Manage inbound Private Link connections using the Runtime Fabric API. The examples on this
> page use `` curl` ``. Replace the placeholder values with your organization ID, private space ID,
> and access token.

## Before You Begin

Before you configure an inbound Private Link connection, ensure that you have:

- A private space that wasn’t created by the VPC upgrade tool. To use inbound Private Link when
  migrating from CloudHub, create a new private space. See
  [Create a New Private Space Manually](https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-new-space).

- Inbound Private Link enabled for your organization. This feature is enabled per organization. If
  it isn’t enabled, calls to the endpoint service return `403` with the message
  `Inbound PrivateLink feature is not enabled for this organization`. To request access, contact
  your account team or Support.

- A private space that is fully provisioned and in a ready state. See
  [Creating and Configuring a Private Space](https://docs.mulesoft.com/cloudhub-2/ps-create-configure).

- Permission to manage the private space. You can manage the endpoint service only from the
  organization that owns the private space, not from an organization that shares the space with it.

- One or more AWS IAM principal ARNs that you want to authorize to connect, and access to those
  accounts to create interface VPC endpoints. For the accepted ARN formats, see
  [Configure the Inbound Connection](#configure-the-inbound-connection) .

- A bearer token to call the API.

  To get a bearer access token for your Anypoint organization, follow the instructions from
  [Anypoint identity](https://docs.mulesoft.com/access-management/saml-bearer-token) or
  [external identity](https://help.salesforce.com/s/articleView?id=001115323&type=1). The token
  owner requires permission to manage private spaces.

## The Endpoint Service Resource

All inbound Private Link operations act on a single resource:

```text
https://anypoint.mulesoft.com/runtimefabric/api/organizations/{orgId}/privatespaces/{privateSpaceId}/endpointservice
```

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Method</th><th>Purpose</th><th>Response</th></tr></thead><tbody><tr><td><p><code>POST</code></p></td><td><p>Create the endpoint service for the private space.</p></td><td><p><code>201</code> (returns <code>true</code>)</p></td></tr><tr><td><p><code>GET</code></p></td><td><p>Read the endpoint service and its live AWS status.</p></td><td><p><code>200</code> (<code>EndpointServiceResponse</code>)</p></td></tr><tr><td><p><code>PATCH</code></p></td><td><p>Update the authorized principals and/or connected VPC endpoints.</p></td><td><p><code>200</code> (returns <code>true</code>)</p></td></tr><tr><td><p><code>DELETE</code></p></td><td><p>Remove the endpoint service.</p></td><td><p><code>204</code></p></td></tr></tbody></table>

All requests are authenticated using a bearer token and authorized against the organization that
owns the private space. A request for a space that your token can’t see returns `404`. A request
without sufficient permissions returns `403`. A `GET` request also returns `404` when the private
space exists without an endpoint service, such as when you send a `GET` request before a `POST`
request.

## Configure the Inbound Connection

Create the endpoint service, and authorize the AWS accounts (principals) to connect.

The request body accepts these properties:

`principals`

Required. An array of AWS IAM principal ARNs authorized to create interface VPC endpoints for this
endpoint service. Only these principals can connect. Use the full ARN form, such as
`arn:aws:iam::<account-id>:root`, to authorize an entire account, or
`arn:aws:iam::<account-id>:role/<role-name>` for a specific role or user.

`vpcEndpoints`

Optional (defaults to `[]`). An array of your interface VPC endpoint IDs authorized to connect to
the endpoint service. This array is usually empty at creation time because you can’t add endpoint
IDs until the endpoint service exists. You supply endpoint IDs later using a `PATCH` request.

> [!NOTE] MuleSoft resolves your private space’s internal load balancer automatically. A private
> space can have only one endpoint service. A second `POST` returns `400`.

To create the endpoint service:

```curl
curl -X POST \
  "https://anypoint.mulesoft.com/runtimefabric/api/organizations/$ORG/privatespaces/$PS/endpointservice" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
        "principals": ["arn:aws:iam::111122223333:root"]
      }'
```

A `201` response indicates that the request succeeded. MuleSoft then asynchronously completes these
actions:

- Provisions the AWS endpoint service in front of your private space’s internal NLB.

- Authorizes your principals.

- Assigns the internal NLB domain as your private DNS name.

- Verifies domain ownership.

## Establish the Private Link Connection

1.  Check for the endpoint service name: Because provisioning is asynchronous, the resource updates
    the `status` when the service becomes available and populates the `endpointServiceName`:

    ```curl
    curl \
      "https://anypoint.mulesoft.com/runtimefabric/api/organizations/$ORG/privatespaces/$PS/endpointservice" \
      -H "Authorization: Bearer $TOKEN"
    ```

    A representative `EndpointServiceResponse`:

    ```json
    {
      "endpointServiceName": "com.amazonaws.vpce.us-east-1.vpce-svc-0123456789abcdef0",
      "serviceOwner": "123456789012",
      "status": "Available",
      "baseEndpointDnsNames": ["vpce-svc-0123456789abcdef0.us-east-1.vpce.amazonaws.com"],
      "privateDnsName": "*.internal-012abc.usa-e1.cloudhub.io",
      "principals": ["arn:aws:iam::111122223333:root"],
      "vpcEndpoints": [
        {
          "awsId": "vpce-0abc123def4567890",
          "serviceName": "com.amazonaws.vpce.us-east-1.vpce-svc-0123456789abcdef0",
          "status": "available",
          "message": null,
          "dnsEntries": [
            "vpce-0abc123def4567890-a1b2c3d4.vpce-svc-0123456789abcdef0.us-east-1.vpce.amazonaws.com"
          ],
          "connectableAZs": ["us-east-1a", "us-east-1b"]
        }
      ]
    }
    ```

    > [!NOTE] If the endpoint service exists in the configuration but hasn’t been provisioned in
    > AWS, `status` returns `unknown`. Wait for the endpoint service to become available before
    > continuing.

2.  Create interface VPC endpoints in your AWS account: In each of your VPCs, create an
    [interface VPC endpoint](https://docs.aws.amazon.com/vpc/latest/privatelink/create-interface-endpoint.html)
    that targets the `endpointServiceName` returned above. Choose subnets in availability zones that
    overlap the service’s `connectableAZs`, and attach a security group that permits traffic to your
    application ports.

    If the consumer is another CloudHub 2.0 private space instead of a VPC in your AWS account,
    create the VPC endpoint in that private space using the outbound Private Link flow. Specify
    `endpointServiceName` as the service name. For setup instructions, see
    [Setting Up an Outbound Private Link Connection](https://docs.mulesoft.com/cloudhub-2/ps-outbound-private-link).

3.  Register your VPC endpoint IDs with MuleSoft so that the endpoint service can accept
    connections: Unregistered endpoint IDs remain in `pendingAcceptance` on the endpoint service.

    ```curl
    curl -X PATCH \
      "https://anypoint.mulesoft.com/runtimefabric/api/organizations/$ORG/privatespaces/$PS/endpointservice" \
      -H "Authorization: Bearer $TOKEN" \
      -H "Content-Type: application/json" \
      -d '{
            "vpcEndpoints": ["vpce-0abc123def4567890"]
          }'
    ```

4.  Resolve your application hostnames to the endpoint: CloudHub 2.0 ingress selects the target
    application by its hostname, which belongs to the private space’s internal domain, such as
    `{app}.internal-{id}.{region}.cloudhub.io`. Ensure that the private space’s TLS certificate
    matches that domain.

    To resolve application hostnames, enable private DNS on your interface VPC endpoint. MuleSoft
    verifies domain ownership of `privateDnsName`. Because `privateDnsName` is a wildcard domain
    (`*.internal-{id}.{region}.cloudhub.io`) that covers application hostnames one level below it,
    private DNS resolves hostnames to the endpoint inside your VPC.

    Alternatively, map each application hostname to the endpoint. For example, create a CNAME record
    in a Route 53 private hosted zone that points the application hostname to one of the endpoint’s
    `dnsEntries`.

## Update an Inbound Connection

Use `PATCH` to change the authorized principals or the set of connected VPC endpoints over time.
Each field uses replace-if-present semantics:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field state</th><th>Effect</th></tr></thead><tbody><tr><td><p>Omitted (<code>null</code>)</p></td><td><p>Left unchanged.</p></td></tr><tr><td><p>Present with values</p></td><td><p>Replaces the current list entirely.</p></td></tr><tr><td><p>Present as <code>[]</code></p></td><td><p>Clears the list.</p></td></tr></tbody></table>

> [!WARNING] Removing a VPC endpoint ID from `vpcEndpoints`, or clearing the list with `[]`, doesn’t
> automatically disconnect an endpoint that’s already connected. First, take action on the consumer
> side.
>
> To disconnect an endpoint:
>
> 1.  On the consumer side, remove the endpoint from the connection, or delete the interface VPC
>     endpoint if it’s attached to another private space.
>
> 2.  Remove that VPC endpoint ID from `vpcEndpoints` using a `PATCH` request.
>
> Removing the owning principal using a `PATCH` request prevents that principal from creating new
> endpoints, but doesn’t tear down established connections.

For example, to authorize an additional AWS account without affecting connected endpoints, provide
the full list of `principals` and omit `vpcEndpoints`:

```curl
curl -X PATCH \
  "https://anypoint.mulesoft.com/runtimefabric/api/organizations/$ORG/privatespaces/$PS/endpointservice" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
        "principals": [
          "arn:aws:iam::111122223333:root",
          "arn:aws:iam::444455556666:root"
        ]
      }'
```

## Delete an Inbound Connection

Before you delete the endpoint service, disconnect every consuming VPC endpoint. On the consumer
side, remove each endpoint from the connection, or delete the interface VPC endpoint if it’s
attached to another private space. If VPC endpoints remain connected, removing the AWS endpoint
service fails.

To remove the endpoint service, delete the resource:

```curl
curl -X DELETE \
  "https://anypoint.mulesoft.com/runtimefabric/api/organizations/$ORG/privatespaces/$PS/endpointservice" \
  -H "Authorization: Bearer $TOKEN"
```

A `204` response indicates that MuleSoft cleared the configuration. MuleSoft removes the underlying
AWS endpoint service asynchronously, rather than immediately when the `204` response returns.

## Use the Private Link

After establishing a connection, complete these steps to reach private space applications using the
interface VPC endpoint:

1.  Verify that your route tables, network ACLs, and security groups permit traffic from your
    workloads to the endpoint network interfaces.

2.  Add an inbound firewall rule on the private space to permit HTTP/HTTPS traffic from your
    consumer-side CIDR block. Use the CIDR of the client subnets or VPC that originate requests,
    rather than the interface VPC endpoint subnet. Without this rule, the private space blocks
    traffic arriving over the endpoint service. See
    [Creating and Configuring a Private Space](https://docs.mulesoft.com/cloudhub-2/ps-create-configure).

3.  Point requests to the application hostname resolving to the interface VPC endpoint. See
    [Establish the Private Link Connection](#establish-the-private-link-connection).

Traffic flows privately over AWS PrivateLink to your private space internal NLB and to your deployed
apps.

## Endpoint Service Response Reference

The `GET` response (`EndpointServiceResponse`) contains:

<table><colgroup><col> <col></colgroup><thead><tr><th>Field</th><th>Description</th></tr></thead><tbody><tr><td><p><code>endpointServiceName</code></p></td><td><p>The service name you use to create interface VPC endpoints in your AWS account.</p></td></tr><tr><td><p><code>serviceOwner</code></p></td><td><p>The AWS account ID that owns the endpoint service (the private space’s account).</p></td></tr><tr><td><p><code>status</code></p></td><td><p>The provisioning and availability status of the endpoint service. Returns <code>unknown</code> before AWS provisioning completes.</p></td></tr><tr><td><p><code>baseEndpointDnsNames</code></p></td><td><p>The regional DNS names of the endpoint service.</p></td></tr><tr><td><p><code>privateDnsName</code></p></td><td><p>The private DNS name assigned to the endpoint service (your private space’s internal domain).</p></td></tr><tr><td><p><code>principals</code></p></td><td><p>The AWS principals currently authorized to connect.</p></td></tr><tr><td><p><code>vpcEndpoints</code></p></td><td><p>The live status of each connected interface VPC endpoint: <code>awsId</code>, <code>serviceName</code>, <code>status</code>, <code>message</code> (an error description returned if the endpoint fails), <code>dnsEntries</code>, and <code>connectableAZs</code>.</p></td></tr></tbody></table>

## Entitlements

Each endpoint service consumes one network connection entitlement from your quota. A private space
can have only one endpoint service, but you can create an endpoint service in each private space.
Creating an endpoint service when no entitlements remain returns a 400 response indicating that you
reached the network connection limit.

Interface VPC endpoints count only on the consumer side, against the quota of the private space
where you add the VPC endpoint. They don’t count against the endpoint service.

## Limitations

- A private space supports only one inbound endpoint service.

- The endpoint service is available only in the private space’s AWS region. Create consuming
  interface VPC endpoints in that same region.

- Manage the endpoint service only from the organization that owns the private space, not from an
  organization that shares the private space.

- Provisioning is asynchronous. The endpoint service isn’t available immediately when the `POST`
  request returns. Poll `GET` before creating VPC endpoints.

- CMuleSoft rejects create and update requests while deleting a private space.

## See Also

- [Setting Up an Outbound Private Link Connection](https://docs.mulesoft.com/cloudhub-2/ps-outbound-private-link)

- [Creating and Configuring a Private Space](https://docs.mulesoft.com/cloudhub-2/ps-create-configure)

- [Obtaining an API Bearer Token Using a SAML Assertion](https://docs.mulesoft.com/access-management/saml-bearer-token)

- [How to generate your Authorization Bearer token for Anypoint Platform](https://help.salesforce.com/s/articleView?id=001115323&type=1)

- [AWS PrivateLink documentation](https://docs.aws.amazon.com/vpc/latest/privatelink/)
