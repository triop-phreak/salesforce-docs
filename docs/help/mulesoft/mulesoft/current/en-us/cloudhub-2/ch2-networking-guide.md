---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: de0ca9c637062bf94cbadacbde4e110276fa4882a022af575edc814c02dad0d4
title: CloudHub 2.0 Networking Architecture
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ch2-networking-guide.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ch2-networking-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 22491da801719d5bc90191ebd24aa7174cec9b6d43a5e13bd0e50b949e88d839
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
---

# CloudHub 2.0 Networking Architecture

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

CloudHub 2.0 is MuleSoft’s fully managed, containerized integration platform as a service (iPaaS).
Deploy APIs and integrations as lightweight containers in the cloud, ensuring they’re maintainable,
secure, and scalable.

This document provides relevant information regarding the configuration and administration of
CloudHub 2.0 networks, network interfaces, and network services. For information about different
deployment scenarios, see [Deployment Options](https://docs.mulesoft.com/runtime-manager/deployment-strategies).

The basic components of the CloudHub 2.0 networking architecture are an HTTP load balancer, Mule
replica DNS records, private spaces, and regional services.

- [HTTP Load Balancer](#http-load-balancer)

- [DNS Records](#dns-records)

- [Private Spaces Configurations](#private-spaces-configurations)

- [Regional Services](#regional-services)

![Basic Components of CloudHub 2.0 Networking Architecture in a Private Space](/mulesoft/current/en-us/cloudhub-2/_images/ch2-networking-architecture-ps-diagram.png)

![Basic Components of CloudHub 2.0 Networking Architecture in a Shared Space](/mulesoft/current/en-us/cloudhub-2/_images/ch2-networking-architecture-shs-diagram.png)

## HTTP Load Balancer

CloudHub 2.0 provides a load-balancing service for all integrations. You can use a default endpoint
or provision a custom endpoint with your own certificate.

When you deploy an application to two or more replicas, CloudHub 2.0 provides an HTTP load-balancing
service that automatically distributes HTTP requests among your assigned replicas.

The CloudHub 2.0 load-balancing service performs a round-robin load distribution across application
replicas, which provides horizontal scalability. The load-balancing service also provides
transparent switchover when an application is upgraded. See
[Updating Apps Deployed to CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-update-apps).

Each application deployed to CloudHub 2.0 has both default public and internal DNS records that
refer to the load balancer: `<app>.<space-id>.<region>.cloudhub.io.` and
`<app>.internal-<space-id>.<region>.cloudhub.io.`.

The CloudHub 2.0 private spaces load-balancing service accepts public traffic on the standard HTTPS
port: `443`. For private spaces, you can also accept HTTP traffic on the standard HTTP port: `80`.
Shared spaces don’t accept port `80`.

### Mule Application Ports

Applications must listen on host `0.0.0.0` and port via the reserved property `${http.port}`.
MuleSoft allocates the value of this property.

The load-balancing service forwards traffic to deployed applications.

### Upstream HTTPS Traffic

By default, the load-balancing service forwards traffic to deployed applications over HTTP. To use
HTTPS:

- Enable the **Last-Mile Security** setting in the **Ingress** tab of the
  [deployment settings](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-private-space#configure-endpoint-path).

- Configure the application to listen on HTTPS by providing a certificate in the TLS context of your
  private space.

The following example shows a Mule application configuration that exposes an HTTPS endpoint:

```console
<http:listener-config name="HTTP_Listener_Configuration" protocol="HTTPS" host="0.0.0.0" port="${http.port}" doc:name="HTTP Listener Configuration" >
		<tls:context name="TLS_Context_Custom_Keystore" doc:name="TLS Context">
			<tls:key-store type="jks" path="server.jks" keyPassword="" password="" alias="" />
		</tls:context>
</http:listener-config>
```

### Load Balancer Connections

For each request a client makes through the CloudHub 2.0 load balancer
`(<app>.<space-id>.<region>.cloudhub.io)`, the load balancer maintains two connections: one
connection between the client and the load balancer, and another connection between the load
balancer and the application. For each connection, the load balancer manages a default idle timeout
of 15 seconds that is triggered when no data is sent over either connection. If no data is sent or
received during this duration, the load balancer closes both connections.

For connections that take longer than 300 seconds to process from either side, handle the processing
asynchronously. You can customize the Read Response Timeout value in the **Advanced** tab of your
[private space settings](https://docs.mulesoft.com/cloudhub-2/ps-config-advanced#configure-http-requests-and-read-response-timeout) in
Runtime Manager, or via the Mule application
[global configurations](https://docs.mulesoft.com/mule-runtime/latest/global-settings-configuration) of the
[Mule configuration file](https://docs.mulesoft.com/mule-runtime/latest/about-mule-configuration).

## DNS Records

The following DNS records are exposed for your CloudHub 2.0 applications:

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p><code>*.&lt;space-id&gt;.&lt;region&gt;.cloudhub.io</code></p></div></div></td><td><div><div><p>Applications running inside a private space.</p></div></div></td></tr><tr><td><div><div><p><code>&lt;space-id&gt;.&lt;region&gt;.cloudhub.io</code></p></div></div></td><td><div><div><p>Record pointing to the load balancer. Use this record as the target of a custom domain CNAME.</p></div></div></td></tr><tr><td><div><div><p><code>*.internal-&lt;space-id&gt;.&lt;region&gt;.cloudhub.io</code></p></div></div></td><td><div><div><p>Applications running inside a private space. The IP addresses for this DNS record are accessible only within your <a href="https://docs.mulesoft.com/cloudhub-2/ch2-private-space-about">private spaces</a>. They cannot be accessed within <a href="https://docs.mulesoft.com/cloudhub-2/ch2-shared-space-about">shared spaces</a>.</p></div></div></td></tr><tr><td><div><div><p><code>internal-&lt;space-id&gt;.&lt;region&gt;.cloudhub.io</code></p></div></div></td><td><div><div><p>Internal load balancer. Use this record as the target of a custom domain CNAME. The IP addresses for this DNS record are accessible only within your private spaces. They cannot be accessed within shared spaces.</p></div></div></td></tr></tbody></table>

## Private Spaces Configurations

The following configurations apply to private spaces only.

### Application-to-Application Communication

An application communicates with another application via:

- The default public DNS name: `app.sxjsip.aus-s1.cloudhub.io`

- The default internal DNS name (in private spaces only): `app.internal-sxjsip.aus-s1.cloudhub.io`

- The custom domain name (if configured): `acme.example.com`

If you use the internal DNS name, traffic remains within the private space network. You can delete
or omit the externally exposed endpoint when deploying an application to a private space. In that
case, use the application’s internal endpoint for internal traffic.

If you use the private space’s local endpoint, traffic doesn’t leave the private space. However, the
private space’s local endpoint isn’t highly available. The endpoint can be unreachable during some
private space operations, such as disaster recovery. The private space’s local endpoint allows
traffic within the same environment only.

### Custom Domain Name

You can apply custom certificates to your private space. CloudHub 2.0 parses the CN and SAN lists
from the certificate and makes those domains available when deploying applications.

Configure either in the public or the internal DNS record to CNAME. For example:

\*.example.com => sxjsip.aus-s1.cloudhub.io \*.example.com => internal-sxjsip.aus-s1.cloudhub.io

### IP Ranges

Traffic egressing to the internet originates from an IP address listed under the **Outbound Static
IPs** field of the private network configuration. These outbound static IPs don’t change during the
lifetime of the private space.

The public DNS target and the private DNS target IPs also don’t change during the lifetime of the
private space.

The private DNS target uses private static IP addresses. These IP addresses remain constant
throughout the lifetime of the private space. This makes them suitable for use in internal DNS
configurations or allowlists in your connected external networks.

You can view the public DNS target IP addresses in the **Inbound IP Addresses** section of the
private space network configuration.

Traffic egressing to a VPN or Transit Gateway (TGW) originates from the private space CIDR block.

![Inbound and outbound IPs listed in the UI](/mulesoft/current/en-us/cloudhub-2/_images/ch2-networking-ip-ranges.png)

Private spaces also use several secondary CIDR for internally.

If you use BGP routing protocols, you can publish these CIDR blocks to your gateway:

100.64.0.0/16 100.66.0.0/16 100.67.0.0/16 100.68.0.0/16

Because of this, `100.64.0.0/10` is [not a supported range](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#unusable-cidr) for
private spaces.

You can filter these prefixes from the route map.

You can also indicate a reserved range for your on-prem network upon creating your private space.
CloudHub 2.0 doesn’t use reserved ranges indicated by customers. For more information, see
[Reserved Corporate CIDR](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#reserved-cidr).

### Connections

Private spaces support two types of connections: Virtual Private Network (VPN) and Transit Gateway
(TGW).

Each Anypoint VPN connection consists of two tunnels that enable you to connect to a single public
IP address at a remote location. VPNs are highly available if you configure both tunnels on your
endpoint.

Additionally, you can define redundant VPN connections for increased resiliency. As a managed
service, the underlying VPN service is often upgraded. Routine maintenance can briefly disable one
of the two tunnels of your VPN connection. Your VPN connection automatically fails over to the
second tunnel during this time, so access isn’t interrupted. For this reason, you must configure
both tunnels on your endpoint.

By design, TGW connections are highly available. Don’t create redundant TGW connections. For more
information, see [Transit Gateway Attachments](https://docs.mulesoft.com/cloudhub-2/ps-tgw-about).

CloudHub VPC AWS direct connect connections are deprecated in CloudHub 2.0. Instead, use TGW
attachments. If you delete a private space with an attached TGW, the transit gateway is saved, and
you can reattach it to a different private space.

#### Connections Between CloudHub and CloudHub 2.0

Use a [TGW attachment](https://docs.mulesoft.com/cloudhub-2/ps-create-configure-tgw) to connect a dedicated VPC in CloudHub to a CloudHub
2.0 private space. You must apply the attachments independently in CloudHub and CloudHub 2.0.

### Firewall Rules and Port Access

> [!NOTE] CloudHub 2.0 private spaces provide configurable inbound and outbound firewall rules, with
> ports `80` and `443` open by default. Private spaces don’t include a built-in Web Application
> Firewall (WAF) or Layer 7 DDoS protection. If you need these protections, implement them
> externally.

HTTP Ingress

By default, ports `443` and `80` are exposed for all external inbound traffic. You can remove or
change these ports to restrict inbound traffic.

Non-HTTP Ingress

By default, no non-http ports are open. You can open a fixed list of TCP ports (30500-32500) to
allow non-http traffic to flow to your Mule applications. Those ports are only reachable from within
the private space or originated from a VPN or a TGW. For more information about how to allow TCP
traffic for your private space, see
[Deploy an App with TCP using the Application Manager API](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-api).

> [!IMPORTANT] Two networks on the same transit gateway can share an identical or overlapping CIDR.
> Those networks are two private spaces, or a private space and a CloudHub VPC. Overlapping ranges
> include `100.64.0.0/16`, `100.66.0.0/16`, and `100.67.0.0/16`. AWS doesn’t add routes for the
> newly attached VPC to the transit gateway route table of the VPC that already uses that CIDR. AWS
> Transit Gateway behaves this way for any attached VPC. For details, see
> [Transit gateway attachments to a VPC](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpc-attachments.html)
> in the AWS documentation.
>
> CloudHub completes the attachment and route association without showing this conflict. After you
> migrate from CloudHub to CloudHub 2.0, TCP traffic to NodePort services (ports 30500–32500) can
> fail to reach the private space. The failure occurs when the private space CIDR overlaps a network
> already connected to the transit gateway. AWS doesn’t propagate the routes that this traffic
> needs.

Egress

By default, applications can make outbound connections to any destination and port. You can change
this behavior to restrict egress traffic.

You can remove all ingress and egress rules from and to the internet. In this case, the private
space still functions normally because of these control measures:

- Anypoint Monitoring ingestion traffic firewall rules are implicitly added to all Mule
  applications’ firewall rules.

- Essential AWS services traffic flows are always allowed from Mule applications.

- You can apply egress rules at the application level. For more information, see
  [Configuring Application-Level Egress Rules](https://docs.mulesoft.com/cloudhub-2/ps-config-app-level-egress).

- You can remove the default route to the Internet Gateway. However, for the egress firewall rules
  to work, the destination IPs must be routable.

#### Required Outbound Hostnames When the Default Route Is Removed

If you remove the default route to the Internet Gateway and route all traffic (`0.0.0.0/0`) through
a transit gateway or VPN, update your firewall or proxy. Allow outbound HTTPS traffic on port `443`
to the hostnames required for your control plane. CloudHub 2.0 uses these hostnames to pull the
container images that it needs to deploy applications. If your firewall or proxy blocks these
hostnames, deployments fail with `ErrImagePull` or `ImagePullBackOff` errors. The error message can
include `TLS handshake timeout`.

The required hostnames vary by control plane. Use the hostnames for your control plane, regardless
of the runtime region where your private space runs.

##### US Cloud

This table lists the required hostname endpoint configurations for the US Cloud.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Port</th><th>Protocol</th><th>Hostnames</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>443</p></div></div></td><td><div><div><p>HTTPS</p></div></div></td><td><div><div><p><code>rtf-runtime-registry.kprod.msap.io</code></p></div></div></td><td><div><div><p>Container image registry.</p></div></div></td></tr><tr><td><div><div><p>443</p></div></div></td><td><div><div><p>HTTPS</p></div></div></td><td><div><div><p><code>prod-us-east-1-starport-layer-bucket.s3.amazonaws.com</code>, <code>prod-us-east-1-starport-layer-bucket.s3.us-east-1.amazonaws.com</code></p></div></div></td><td><div><div><p>Container image delivery.</p></div></div></td></tr></tbody></table>

##### EU Cloud

This table lists the required hostname endpoint configurations for the EU Cloud.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Port</th><th>Protocol</th><th>Hostnames</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>443</p></div></div></td><td><div><div><p>HTTPS</p></div></div></td><td><div><div><p><code>rtf-runtime-registry.kprod-eu.msap.io</code></p></div></div></td><td><div><div><p>Container image registry.</p></div></div></td></tr><tr><td><div><div><p>443</p></div></div></td><td><div><div><p>HTTPS</p></div></div></td><td><div><div><p><code>prod-eu-central-1-starport-layer-bucket.s3.amazonaws.com</code>, <code>prod-eu-central-1-starport-layer-bucket.s3.eu-central-1.amazonaws.com</code></p></div></div></td><td><div><div><p>Container image delivery.</p></div></div></td></tr></tbody></table>

##### Canada Cloud

This table lists the required hostname endpoint configurations for the Canada Cloud.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Port</th><th>Protocol</th><th>Hostnames</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>443</p></div></div></td><td><div><div><p>HTTPS</p></div></div></td><td><div><div><p><code>rtf-runtime-registry-mulesoft-cp.sfdc-58ktaz.svc.sfdcfc.net</code></p></div></div></td><td><div><div><p>Container image registry.</p></div></div></td></tr><tr><td><div><div><p>443</p></div></div></td><td><div><div><p>HTTPS</p></div></div></td><td><div><div><p><code>prod-us-east-1-starport-layer-bucket.s3.us-east-1.amazonaws.com</code></p></div></div></td><td><div><div><p>Container image delivery.</p></div></div></td></tr></tbody></table>

##### Japan Cloud

This table lists the required hostname endpoint configurations for the Japan Cloud.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Port</th><th>Protocol</th><th>Hostnames</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>443</p></div></div></td><td><div><div><p>HTTPS</p></div></div></td><td><div><div><p><code>rtf-runtime-registry-mulesoft-cp.sfdc-mchho0.svc.sfdcfc.net</code></p></div></div></td><td><div><div><p>Container image registry.</p></div></div></td></tr><tr><td><div><div><p>443</p></div></div></td><td><div><div><p>HTTPS</p></div></div></td><td><div><div><p><code>prod-us-east-1-starport-layer-bucket.s3.us-east-1.amazonaws.com</code></p></div></div></td><td><div><div><p>Container image delivery.</p></div></div></td></tr></tbody></table>

##### India Cloud

This table lists the required hostname endpoint configurations for the India Cloud.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Port</th><th>Protocol</th><th>Hostnames</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>443</p></div></div></td><td><div><div><p>HTTPS</p></div></div></td><td><div><div><p><code>rtf-runtime-registry-mulesoft-cp.sfdc-y37hzm.svc.sfdcfc.net</code></p></div></div></td><td><div><div><p>Container image registry.</p></div></div></td></tr><tr><td><div><div><p>443</p></div></div></td><td><div><div><p>HTTPS</p></div></div></td><td><div><div><p><code>prod-us-east-1-starport-layer-bucket.s3.us-east-1.amazonaws.com</code></p></div></div></td><td><div><div><p>Container image delivery.</p></div></div></td></tr></tbody></table>

##### Australia Cloud

This table lists the required hostname endpoint configurations for the Australia Cloud.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Port</th><th>Protocol</th><th>Hostnames</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>443</p></div></div></td><td><div><div><p>HTTPS</p></div></div></td><td><div><div><p><code>rtf-runtime-registry-mulesoft-cp.sfdc-vwfla6.svc.sfdcfc.net</code></p></div></div></td><td><div><div><p>Container image registry.</p></div></div></td></tr><tr><td><div><div><p>443</p></div></div></td><td><div><div><p>HTTPS</p></div></div></td><td><div><div><p><code>prod-us-east-1-starport-layer-bucket.s3.us-east-1.amazonaws.com</code></p></div></div></td><td><div><div><p>Container image delivery.</p></div></div></td></tr></tbody></table>

##### United Kingdom Cloud

This table lists the required hostname endpoint configurations for the United Kingdom Cloud.

<table><colgroup><col> <col> <col> <col></colgroup><thead><tr><th>Port</th><th>Protocol</th><th>Hostnames</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>443</p></div></div></td><td><div><div><p>HTTPS</p></div></div></td><td><div><div><p><code>rtf-runtime-registry-mulesoft-cp.sfdc-5pakla.svc.sfdcfc.net</code></p></div></div></td><td><div><div><p>Container image registry.</p></div></div></td></tr><tr><td><div><div><p>443</p></div></div></td><td><div><div><p>HTTPS</p></div></div></td><td><div><div><p><code>prod-us-east-1-starport-layer-bucket.s3.us-east-1.amazonaws.com</code></p></div></div></td><td><div><div><p>Container image delivery.</p></div></div></td></tr></tbody></table>

If your firewall or proxy inspects TLS traffic, exclude these hostnames from TLS inspection.
Otherwise, image pulls fail with the error `x509: certificate signed by unknown authority`.

If you previously allowed an Amazon ECR endpoint, such as
`<account-id>.dkr.ecr.<region>.amazonaws.com`, for image pulls, also allow these hostnames.

### Test Private Space Connectivity

To test connectivity to applications in a private space, use the **Network Tools** application. ICMP
ping isn’t a supported connectivity test, so a failed ping doesn’t mean that your application is
down. For download and usage information, see
[How To Use Network Tools Application](https://help.salesforce.com/s/articleView?id=001115029&type=1).

If traffic reaches the firewall but gets no response, check these common causes:

- A port restriction. The internal load balancer accepts traffic on port `443`.

- A pod-network CIDR that isn’t allowlisted in your connected network.

## Regional Services

The DNS record and the load balancer for your integration can change depending on the region you
deploy your applications in.

For the runtime regions available for each control plane, including the **Region** token used in DNS
records, see [Runtime Plane Regions and DNS Records](https://docs.mulesoft.com/cloudhub-2/ch2-architecture#regions-and-dns-records).

> [!NOTE] URL formats vary by control plane:
>
> US Cloud Control Plane
>
> URLs don’t include a region suffix before `cloudhub.io`.  
> Example: `myapp.usa-e1.cloudhub.io`
>
> Non-US Control Planes
>
> URLs include a region suffix (such as `eu1`, `ca1`, `jp1`, `in1`, `au1`, `gb1`, or `br1`) before
> `cloudhub.io`.  
> Examples: `myapp.irl-e1.eu1.cloudhub.io`, `myapp.can-c1.ca1.cloudhub.io`,
> `myapp.jpn-e1.jp1.cloudhub.io`, `myapp.ind-w1.in1.cloudhub.io`, `myapp.aus-s1.au1.cloudhub.io`,
> `myapp.gbr-e1.gb1.cloudhub.io`, `myapp.bra-s1.br1.cloudhub.io`

## See Also

- [Runtime Plane Regions and DNS Records](https://docs.mulesoft.com/cloudhub-2/ch2-architecture#regions-and-dns-records)

- [Private Spaces](https://docs.mulesoft.com/cloudhub-2/ch2-private-space-about)

- [Configure SSL Endpoints and Certificates](https://docs.mulesoft.com/cloudhub-2/ps-config-ssl-endpoints)
