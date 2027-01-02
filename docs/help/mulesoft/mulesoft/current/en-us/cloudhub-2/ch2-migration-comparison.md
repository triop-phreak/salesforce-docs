---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 61b32c32419f586341fbbb1ee6dd5c27d7da07e168f3b483eddab5fa7ee9c791
title: Compare CloudHub and CloudHub 2.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ch2-migration-comparison.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ch2-migration-comparison
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8c65aabc57f33c74340a445d90663d4dbc0c1a07c982bb4ca852f7a5056261df
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
# Compare CloudHub and CloudHub 2.0

Identify CloudHub and CloudHub 2.0 differences that can affect your application or infrastructure migration. For the end-to-end migration process, see [Migrate from CloudHub to CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-migration-overview).

## [](#architecture-differences)Architecture Differences

Compare the CloudHub worker-based architecture with the CloudHub 2.0 replica-based architecture.

Details

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CloudHub</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The CloudHub architecture includes two major components: Anypoint Platform services and a multitenant cloud of virtual machines distributed across global regions where your applications run. Individual instances of an application are called workers. CloudHub uses a VM-based infrastructure.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The CloudHub 2.0 architecture includes two major components: Anypoint Platform services and a multitenant cloud of containerized replicas distributed across global regions where your applications run. Individual instances of an application are called replicas. CloudHub 2.0 uses a container-based infrastructure.</p></td>
</tr>
</tbody>
</table>

## [](#private-network-differences)Private Network Differences

Compare VPC and private space network models, including their address ranges and isolation boundaries.

Details

The Private Network extends your corporate network and helps CloudHub workers and CloudHub 2.0 replicas to access resources behind the corporate firewall. Creating a private network differs between CloudHub and CloudHub 2.0.

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CloudHub</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A <a href="https://docs.mulesoft.com/cloudhub/virtual-private-cloud" class="xref page">Virtual Private Cloud (VPC)</a> is a virtual, private, and isolated cloud network segment for hosting CloudHub workers.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A private space is a virtual, private, and isolated logical space in CloudHub 2.0 for running Mule apps.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Static IPs are managed per application, not at the VPC level. Turn on <strong>Static IPs</strong> for individual apps to receive their own set of egress static IPs.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Static IPs are provisioned at the private space level. All applications in the same private space share these outbound static IPs.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub provides a Shared Load Balancer (SLB) by default for all apps. The Dedicated Load Balancer (DLB) is optional, and you create and configure it within the VPC.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 automatically provisions a fully managed ingress load balancer for the private space.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLS/SSL certificates require manual configuration. The SLB uses the platform’s wildcard certificate. For custom domains, create a DLB and upload PEM-encoded certificates and private keys.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 automatically creates a default TLS context for the private space with wildcard certificates for both internal and public endpoints. You can configure custom vanity domains with your own TLS context for both internal and external endpoints.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A VPC is associated with a single environment.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A private space can be associated with multiple environments based on the environment type (sandbox or production). You can choose which environment types and individual business groups share a private space.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">To move an application to a different region, redeploy it to a VPC in the target region.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">To move an application to a different region, redeploy it to a shared space or private space in the target region. You cannot move an application to a different region once deployed.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">VPCs support VPN connections, VPC peering, and static IPs.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Shared spaces don’t support VPN connections, transit gateway attachments, static IPs, or HTTP traffic on port 80. To use these features, deploy to a private space.</p></td>
</tr>
</tbody>
</table>

## [](#connectivity-methods-differences)Connectivity Methods Differences

Compare the supported options for connecting CloudHub and CloudHub 2.0 applications to external networks.

Details

The private network connects to the corporate network using these connectivity methods:

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CloudHub</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>VPC peering (AWS VPC to Mule VPC)<br>
Requires configuration. Contact the MuleSoft Support team to enable.</p>
</li>
<li>
<p>AWS Direct Connect<br>
Requires configuration. Contact the MuleSoft Support team to enable.</p>
</li>
<li>
<p>Transit Gateway Attachments</p>
</li>
<li>
<p>VPN tunnel/IPsec tunnel</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>VPN tunnel</p>
</li>
<li>
<p>Transit Gateway Attachments</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Ping tests are supported by the Network Tools application.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The <strong>Ping</strong> command isn’t supported due to security restrictions. Use TCP socket tests instead. See <a href="https://help.salesforce.com/s/articleView?id=001115029&amp;type=1">How To Use Network Tools Application For Connectivity Test From CloudHub VPC (KA 001115029)</a>.</p></td>
</tr>
</tbody>
</table>

When upgrading a VPC to a private space, VPN and Transit Gateway connections transfer to the private space, but VPC peering is not migrated and can’t be reused. CloudHub 2.0 apps can’t use CloudHub VPC peering — migrate peering connections to Transit Gateway or VPN before upgrading.

## [](#firewall-rule-differences)Firewall Rule Differences

Compare how each platform controls inbound and outbound traffic with network firewall rules.

Details

**Ingress (Inbound) Rules**

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CloudHub</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub adds firewall rules automatically when you create a VPC.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 adds firewall rules automatically when you create a private space.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">By default, all traffic to a VPC is blocked unless explicitly allowed by a firewall rule. However, CloudHub automatically creates four default inbound firewall rules when you create a VPC.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">By default, inbound traffic is blocked unless explicitly allowed by a firewall rule. However, CloudHub 2.0 automatically creates default rules allowing HTTP (80) and HTTPS (443) from <code>0.0.0.0/0</code>, and a default rule allowing all outbound egress traffic.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudHub creates four default inbound rules automatically:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Two rules to allow inbound connections from within your local Anypoint VPC through ports 8091 and 8092.</p>
<div class="ulist">
<ul>
<li>
<p>Specifically for DLB interactions.</p>
</li>
</ul>
</div>
</li>
<li>
<p>Two rules allow inbound connections from anywhere through ports 8081 and 8082.</p>
<div class="ulist">
<ul>
<li>
<p>Specifically for SLB interactions.</p>
</li>
</ul>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudHub 2.0 creates two default inbound rules automatically:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Two rules to allow inbound connections from any host:</p>
<div class="ulist">
<ul>
<li>
<p>HTTPS: port 443</p>
</li>
<li>
<p>HTTP: port 80</p>
</li>
</ul>
</div>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub supports HTTP, HTTPS, and TCP protocols. The Dedicated Load Balancer (DLB) also supports WebSockets (ws and wss).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 supports HTTP, HTTPS, and TCP protocols. The upgrade tooling does not support TCP traffic migration yet.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The maximum number of firewall rules is approximately 35 per VPC, depending on the number of rules CloudHub requires.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The maximum number of inbound firewall rules is 300.</p></td>
</tr>
</tbody>
</table>

**Egress (Outbound) Rules**

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CloudHub</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub doesn’t support egress firewall rules. It allows all outbound traffic by default.</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudHub 2.0 creates two default outbound rules automatically. You can configure additional rules and application-level egress rules for granular control. The maximum number of outbound firewall rules is 300.</p>
</div>
<div class="paragraph">
<p>CloudHub 2.0 adds two egress rules by default. You can delete these rules if you want to block all outbound traffic for security reasons:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>TCP: All ports (to anywhere)</p>
</li>
<li>
<p>HTTPS: 443 (to anywhere)</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

**Application-Level Egress Rules**

CloudHub 2.0 supports egress firewall rules at the application level. Application-level egress rules are independent of private-space-level firewall rules. See [Configuring Application-Level Egress Rules](https://docs.mulesoft.com/cloudhub-2/ps-config-app-level-egress).

Turn on application-level egress rules in Runtime Manager.

In CloudHub 2.0, egress traffic passes through both application-level control (enforced first) and private-space-level control (enforced after application-level control).

Apply application-level egress rules when you deploy your application. See [Apply Application-Level Egress Rules](https://docs.mulesoft.com/cloudhub-2/ps-config-app-level-egress#apply-application-level-egress-rules-when-deploying-your-applications).

You can configure application-level egress connections, such as:

- Anypoint MQ
- Object Store v2
- API Manager

## [](#static-ip-address-differences)Static IP Address Differences

Compare how CloudHub and CloudHub 2.0 assign inbound and outbound static IP addresses.

Details

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CloudHub</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub supports static IP addresses at the application level.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 supports static IP addresses at the private space level.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">If you turn on <strong>Static IPs</strong> for an application, CloudHub provides outbound static IPs.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 provides inbound and outbound static IPs at the private space level.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Applications deployed to the same VPC don’t automatically share static IPs. If you turn on <strong>Static IPs</strong> for an application, it receives its own set of outbound static IPs. Inbound static IPs are available only through a DLB, and all applications behind the same DLB share them.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Applications deployed to the same private space use the same set of inbound and outbound static IPs. To have unique static IPs per application, use a different private space.</p></td>
</tr>
</tbody>
</table>

## [](#load-balancing-differences)Load Balancing Differences

Compare the load-balancing models and traffic-routing capabilities of CloudHub and CloudHub 2.0.

Details

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CloudHub</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CloudHub provides two types of load balancing:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Shared Load Balancer (SLB): CloudHub provides it by default for all apps.</p>
</li>
<li>
<p>Dedicated Load Balancer (DLB): You create it within the VPC.</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 automatically provides a fully managed ingress load balancer for each private space with a simplified architecture that removes the need to select or create load balancers.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub load balancers provide round-robin load distribution across workers.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 provides a fully managed ingress load balancer for each private space that automatically balances inbound traffic across multiple application replicas. The ingress load balancer auto-scales to accommodate traffic. You can configure this load balancer to meet your specific requirements.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub doesn’t support load balancer logs for the DLB. The SLB has no log access.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Download ingress traffic logs from Runtime Manager for full visibility into ingress traffic and troubleshooting.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can assign up to four load balancer units to a Dedicated Load Balancer (DLB) for high availability and load distribution. The Shared Load Balancer (SLB) provides fully managed high availability with no customer configuration required.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 automatically distributes application replicas across two or more availability zones (AZs) for built-in high availability and fault tolerance. If you use the <a href="https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-vpc-upgrade" class="xref page">VPC upgrade tool</a>, the private space inherits the same number of AZs as the original CloudHub VPC.</p></td>
</tr>
</tbody>
</table>

## [](#dlb-features-and-cloudhub-2-0-ingress-equivalents)DLB Features and CloudHub 2.0 Ingress Equivalents

Details

When migrating from a Dedicated Load Balancer (DLB) to CloudHub 2.0’s ingress load balancer, review this feature mapping.

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Feature</th>
<th class="tableblock halign-left valign-top">CloudHub DLB</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0 Ingress</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SSL/TLS termination</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SSL termination happens at the DLB layer.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SSL termination happens at the ingress load balancer layer.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Certificate management</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Upload PEM-encoded certificates and private keys manually. Limited CA certificate support.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Default TLS context with wildcard certificates created automatically. Custom vanity domains supported with your own TLS context. Dynamic certificate management with in-place updates without redeployment.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">URL rewriting</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Configured at the DLB level using mapping rules.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Configured at the application level using domains and endpoints for per-app configuration.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mutual TLS (mTLS)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DLB handles mTLS at the infrastructure level, performing client certificate validation and forwarding certificate information to apps through HTTP headers. An optional mode performs client certificate validation but still passes the request through if the check fails. Accepts certificate files in PEM format only.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Native mTLS with TLS contexts and truststores. Configure mTLS at the private space level with centralized management. Supports forward SSL. Upload truststore files in PEM and JKS formats. Optional mTLS mode is not supported — client certificate validation either passes or the request is rejected.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Protocols</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP, HTTPS, TCP, WebSockets (ws and wss)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTP, HTTPS, TCP. TCP traffic is supported only on newly created private spaces. Upgraded private spaces do not support TCP traffic. If you require TCP, create a new private space.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Logging</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">No DLB log support.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Download ingress traffic logs from Runtime Manager.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">High availability</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Up to four load balancer units.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Auto-scales to accommodate traffic. Replicas are automatically distributed across two or more availability zones (AZs).</p></td>
</tr>
</tbody>
</table>

### Routing Capabilities Comparison

DLB uses mapping rules to route requests. CloudHub 2.0 uses endpoint and path configuration for each app. This table maps the DLB routing model to the CloudHub 2.0 equivalent.

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 40%;">
<col style="width: 40%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Routing Capability</th>
<th class="tableblock halign-left valign-top">CloudHub DLB (Mapping Rules)</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0 (Endpoints &amp; Paths)</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Path-based routing</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mapping rules define an <strong>Input Path</strong> (supports patterns with <code>{variables}</code>), a <strong>Target App</strong>, and an <strong>Output Path</strong> (literal only). The first matching rule wins (priority-ordered). Example: <code>/api/v1/</code> → <code>my-app</code> with output <code>/</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Each application configures its own endpoints with a <strong>Path</strong> (where clients reach the app) and a <strong>Path Rewrite</strong> (the base path the HTTP Listener expects). Configured per-app in the <strong>Ingress</strong> tab. No global priority ordering needed — each app owns its endpoint.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Host-based routing</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DLB uses certificate endpoints (CN or SANs) to match hosts. A wildcard certificate (<code>*.example.com</code>) combined with a <code>{subdomain}</code> variable in the mapping rule routes <code>api.example.com</code> to the <code>api</code> app.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 uses <strong>Domains</strong> configured via TLS contexts at the private space level. Each app selects its domain from a dropdown and specifies a subdomain. Supports the <code>app-name</code> placeholder to auto-resolve. Multiple endpoints per app are supported.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">URL rewriting</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Configured at DLB level. Input Path defines the client-facing path; Output Path defines what is passed to the app. Patterns only in Input Path; Output Path is always literal.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Configured at app level via <strong>Path</strong> and <strong>Path Rewrite</strong> fields. Path is the client-facing URL; Path Rewrite is the internal path for the HTTP Listener.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Multi-app routing on one domain</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Single DLB can route to multiple apps via ordered mapping rules on the same SSL endpoint. Pattern variables (<code>{app}</code>, <code>{layera}</code>, <code>{domaina}</code>) enable dynamic routing.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Each app registers its own endpoint(s) on shared domains. No global rule list — each app’s endpoint is independent. Use unique paths or subdomains to differentiate.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Protocol selection</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mapping rules specify upstream protocol per rule: <code>http</code> (port 8091), <code>https</code> (port 8092), <code>ws</code> (8091), <code>wss</code> (8092).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 apps listen on port 8081 for both HTTP and HTTPS. Protocol is determined by TLS context configuration, not per-rule. WebSocket support via HTTP/HTTPS endpoints.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Wildcard matching</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Pattern variables (<code>{variable}</code>) in Input Path match <code>a-z0-9.&amp;?-_</code> (no slashes). Priority order controls which rule matches.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Subdomain placeholders (<code>app-name</code>, <code>business-group-id</code>, <code>environment-id</code>) provide dynamic matching. No regex or custom variable patterns.</p></td>
</tr>
</tbody>
</table>

Migration considerations.

- DLB mapping rules are centralized in one ordered list per SSL endpoint. CloudHub 2.0 endpoints are distributed because each app manages its own routing. This removes priority conflicts but requires each app to have unique endpoint definitions.
- DLB’s flexible regex-like patterns (`{variable}`) don’t have a direct equivalent in CloudHub 2.0. Apps that rely on dynamic path-to-app-name routing must be reconfigured with explicit per-app endpoints.
- CloudHub 2.0 Path Rewrite supports static per-app mappings, addressing the DLB Output Path limitation that patterns aren’t supported.
- CloudHub 2.0 supports ingress URIs up to 4 KB. Before migrating, identify clients that send request paths or query strings larger than 4 KB and redesign those requests. See [Limits in CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-limits).

For full DLB mapping rules reference, see [Dedicated Load Balancer Mapping Rules](https://docs.mulesoft.com/cloudhub/lb-mapping-rules).  
For CloudHub 2.0 endpoint configuration, see [Configuring Endpoints and Paths for Apps Deployed to a Private Space](https://docs.mulesoft.com/cloudhub-2/ch2-config-endpoints-paths).

### Certificate Migration

The VPC upgrade tool migrates DLB configurations to the new private space on a best-effort basis only. Due to architectural differences between the CloudHub 1.0 DLB and the CloudHub 2.0 ingress controller, automated migration of certificates and vanity domains isn’t guaranteed.

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">Applying certificate changes in the CloudHub 2.0 private space doesn’t impact your live CloudHub 1.0 environment. The two environments are isolated; your existing DLB continues to handle traffic normally until you manually update your DNS CNAME records to point to the new ingress endpoint.</td></tr></tbody></table>

To manually migrate DLB certificates to your CloudHub 2.0 private space.

1. Inventory your DLB certificates.
    
    - In **Runtime Manager**, go to **CloudHub** > **Load Balancers**.
    - Record all certificates, vanity domains, and Subject Alternative Names (SANs).
2. Identify incompatible TLS ciphers.
    
    CloudHub 2.0 doesn’t support TLS 1.1 ciphers. You can’t migrate the following ciphers.
    
    - `ECDHE-ECDSA-AES128-SHA1`
    - `ECDHE-ECDSA-AES256-SHA1`
    - `ECDHE-RSA-AES128-SHA1`
    - `ECDHE-RSA-AES256-SHA1`
        
        If your DLB uses any of these ciphers, reissue certificates with TLS 1.2+ compatible ciphers before migrating.
3. Upload certificates to the private space.
    
    - In **Runtime Manager**, go to your private space and select **Domains & TLS**.
    - Manually upload your server certificates and private keys.
        
        <table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">DLB requires a full certificate chain that includes intermediate and root certificates in a single file. For the CloudHub 2.0 private space, split intermediate and root certificates into a separate file and upload it as the <strong>CA Path Certificate</strong>.</td></tr></tbody></table>
4. Verify SANs.
    
    - Confirm that all Subject Alternative Names for your vanity domains are correctly listed in the uploaded certificate.
5. Create TLS contexts.
    
    - Create a TLS context for each vanity domain or group of domains that share a certificate.
    - Verify that the TLS context is active before switching traffic.

For more information, see [Missing DLB Certificates During CloudHub 1.0 to CloudHub 2.0 Migration (KA 005237268)](https://help.salesforce.com/s/articleView?id=005237268&type=1).

### Allowlist and Denylist Migration

When migrating from a DLB to CloudHub 2.0 ingress, your allowlist rules translate to private space firewall rules. CloudHub 2.0 firewall rules are allow-only — there’s no deny rule equivalent.

- DLB allowlist: Map IP addresses and CIDRs permitted to reach the DLB to ingress firewall rules on the private space.
- DLB denylist: CloudHub 2.0 has no deny rule equivalent. Allow only the required CIDRs, or block traffic upstream with a WAF or Flex Gateway policy.

To migrate access control rules.

1. Export the current DLB allowlist.
    
    - Record all CIDR ranges configured on your DLB allowlist.
2. Create firewall rules in the private space.
    
    - In **Runtime Manager**, go to **Private Spaces** > **\[your space\]** > **Firewall Rules**.
    - Add ingress rules for each CIDR range that was in your DLB allowlist.
    - See [Configuring Firewall Rules to Manage Traffic to and from a Private Space](https://docs.mulesoft.com/cloudhub-2/ps-config-fw-rules).
3. Add infrastructure CIDR ranges.
    
    If your CloudHub 2.0 applications need to communicate with applications still on CloudHub 1.0, add the following CIDR ranges to the DLB allowlist.
    
    - `100.64.0.0/16`
    - `100.66.0.0/16`
    - `100.67.0.0/16`
    - `100.68.0.0/16`
        
        These ranges enable cross-platform communication during phased migration.

### Logging and Monitoring Comparison

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 40%;">
<col style="width: 40%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Aspect</th>
<th class="tableblock halign-left valign-top">CloudHub DLB</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0 Ingress</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Access logs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">No DLB access log support. Logging limited to application-level logs.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Ingress traffic logs available for download from Runtime Manager. Logs include request source IP, response codes, and latency data.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Log access</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">N/A</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">In <strong>Runtime Manager</strong>, go to your private space &gt; <strong>Logs</strong> to download ingress traffic logs.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Application logs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Available via Runtime Manager or Log4j integration.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Available via Runtime Manager or Log4j integration. See <a href="https://docs.mulesoft.com/cloudhub-2/ch2-integrate-log-system" class="xref page">Integrating with Your Logging System Using Log4j</a>.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Monitoring</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Custom alerts based on application metrics.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Monitoring with built-in dashboards. Custom alerts on ingress-level and application-level metrics.</p></td>
</tr>
</tbody>
</table>

### Network Topology Differences

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 1. Hybrid Migration State</caption>
<colgroup>
<col style="width: 20%;">
<col style="width: 40%;">
<col style="width: 40%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Layer</th>
<th class="tableblock halign-left valign-top">CloudHub 1.0 VPC</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0 Private Space</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Internet ingress</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">External clients send HTTPS traffic on port 443 to the Dedicated Load Balancer (DLB).</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">External clients send HTTPS traffic on port 443 to the ingress load balancer.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Load balancing and routing</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The DLB terminates TLS and applies ordered mapping rules.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The ingress load balancer terminates TLS and routes requests by domain and path.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Application runtime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workers receive HTTP or HTTPS traffic on ports 8091 and 8092.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Replicas receive traffic on port 8081.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Connectivity during migration</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workers accept inbound calls from CloudHub 2.0 over the <code>100.64.0.0/16</code>, <code>100.66.0.0/16</code>, <code>100.67.0.0/16</code>, and <code>100.68.0.0/16</code> ranges, provided those ranges are added to the DLB allowlist.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Replicas can call CloudHub 1.0 workers through the DLB using those same ranges, and connect to on-premises or AWS systems through the Transit Gateway using the private space CIDR.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Outbound traffic</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Workers reach backend systems through the VPC network and Transit Gateway.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Replicas use the NAT Gateway when backend systems require outbound static IP addresses.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Backend connectivity</p></td>
<td class="tableblock halign-left valign-top" colspan="2"><p class="tableblock">Both environments connect to backend systems, such as databases and SaaS APIs, through the Transit Gateway.</p></td>
</tr>
</tbody>
</table>

Traffic Paths During Hybrid Migration

- CloudHub 1.0 path: External client → DLB → CloudHub worker → Transit Gateway → backend system.
- CloudHub 2.0 path: External client → ingress load balancer → CloudHub 2.0 replica → Transit Gateway or NAT Gateway → backend system.
- Cross-platform path: A CloudHub 2.0 replica can call a CloudHub 1.0 worker through the DLB when the `100.64.0.0/16`, `100.66.0.0/16`, `100.67.0.0/16`, and `100.68.0.0/16` ranges are added to the DLB allowlist. These ranges don’t support CloudHub 1.0 reaching CloudHub 2.0, and a private space can’t use them as its own CIDR.

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 2. Traffic Flow: DLB and Ingress Controller</caption>
<colgroup>
<col style="width: 20%;">
<col style="width: 40%;">
<col style="width: 40%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Stage</th>
<th class="tableblock halign-left valign-top">CloudHub 1.0 Path</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0 Path</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DNS resolution</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The client requests <code>myapp.example.com</code>, which resolves to <code>[lb-name].lb.anypointdns.net</code>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The client requests <code>myapp.example.com</code>, which resolves to <code>[space-id].[region].cloudhub.io</code>.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">TLS and routing</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The DLB terminates TLS and evaluates its mapping rules.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The ingress load balancer terminates TLS and matches the configured domain and path.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Application request</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The DLB sends HTTP traffic to the CloudHub worker on port 8091.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The ingress load balancer sends HTTP traffic to the CloudHub 2.0 replica on port 8081.</p></td>
</tr>
</tbody>
</table>

Traffic Switching During Migration

CloudHub 2.0 provides two ways to cut over traffic. Choose one, don’t mix them for the same application.

- Gradual, DLB-managed switch: Keep the DNS CNAME pointed at the DLB and use the traffic-switching API or UI to shift a percentage of traffic between the CloudHub 1.0 worker and the CloudHub 2.0 ingress load balancer, which then routes to the CloudHub 2.0 replica. The DLB and the CloudHub 2.0 private space it targets must support this split; see [Step 4: Validate and Switch Traffic](https://docs.mulesoft.com/cloudhub-2/ch2-migration-validate).
- Full DNS cutover: Repoint the CNAME for `myapp.example.com` directly from the DLB to the CloudHub 2.0 ingress endpoint. The DLB and SLB can’t route to apps in a migrated private space, so this is an all-or-nothing switch rather than a gradual one.

For step-by-step DLB migration guidance, see [Infrastructure Considerations for Migration](https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-considerations).

## [](#operational-behavior-differences)Operational Behavior Differences

Details

When migrating from a DLB to CloudHub 2.0 ingress, the following operational behaviors change. These differences affect production traffic and can require changes to your applications.

### HTTP Header Injection

The CloudHub DLB injects HTTP headers that your applications can depend on for routing, logging, or security decisions. CloudHub 2.0’s ingress load balancer doesn’t inject most of these headers by default.

DLB-injected headers not available in CloudHub 2.0.

- `x-ch1-path`: Preserves the original request path before DLB mapping rules are applied.
- `X-Forwarded-Proto-Real`: Original protocol (HTTP or HTTPS).

mTLS client-certificate headers.

CloudHub 2.0’s ingress doesn’t inject `X-SSL-Client-` **headers by default. Enable \*Forward SSL Session** in the TLS context to forward client certificate information to your application via these headers.

- `x-ssl-client-cert`: Client certificate.
- `X-SSL-Client-Verify`: Client certificate verification status for mTLS.
- `X-SSL-Client-DN`: Client certificate distinguished name.
- `X-SSL-Issuer`: Client certificate issuer.
- `X-SSL-Client-Serial`: Client certificate serial number.

<table><tbody><tr><td class="icon"><i class="fa icon-warning" title="Warning"></i></td><td class="content">These headers are appended to, not overridden on, incoming requests. A client that sets its own <code>X-SSL-Client-*</code> header before the ingress forwards the real value can spoof certificate data unless your application strips client-supplied values first.</td></tr></tbody></table>

Headers forwarded by default.

- `X-Real-IP`: Original client IP address.
- `X-Forwarded-For`: Forwarded client IP addresses. See [KB 001123394](https://help.salesforce.com/s/articleView?id=001123394&type=1) for how CloudHub 2.0 populates this header.

DLB security response headers injected on responses.

- `Strict-Transport-Security: max-age=31536000; includeSubdomains;`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `X-XSS-Protection: 1; mode=block`

Migration impact.

- If your application reads `X-SSL-Client-*` headers for mTLS-based authorization decisions, enable Forward SSL Session in the TLS context, and strip any client-supplied values for these headers before trusting them.
- If your application relies on `x-ch1-path` for original path preservation, then note that CloudHub 2.0 doesn’t apply global mapping rules — the application receives the request path directly as configured in its endpoint.
- If downstream security appliances or browsers depend on the DLB’s injected security response headers (`HSTS`, `X-Frame-Options`, and others), then configure your Mule application to return these headers explicitly in responses.

For full reference, see [Dedicated Load Balancer Reserved Headers](https://docs.mulesoft.com/cloudhub/lb-reserved-headers).

### Connection Timeouts and Keep-Alive

Connection timeout behavior differs between CloudHub DLB and CloudHub 2.0 ingress.

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 20%;">
<col style="width: 40%;">
<col style="width: 40%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Behavior</th>
<th class="tableblock halign-left valign-top">CloudHub DLB</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0 Ingress</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Idle connection timeout</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">300 seconds (default). If no data is sent or received within this duration, the DLB closes the connection.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">15 seconds (hardcoded, not configurable). For each request, the load balancer maintains two connections (client→LB and LB→app). If no data is sent or received on either connection within this duration, the load balancer closes both connections.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Keep-alive timeout</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">60 seconds. Connections are closed after new workers come online and the DNS TTL (30 seconds) expires.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Not separately configurable. Governed by the idle connection timeout.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Read-request timeout</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Included in the 300-second idle timeout window.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">300 seconds (hardcoded, not configurable). The maximum time the ingress controller waits to receive the complete request from the client. Applies to both shared and private spaces.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Read-response timeout</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Included in the 300-second idle timeout window.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">300 seconds by default. Configurable up to 3,600 seconds (1 hour) via <strong>Read Response Timeout</strong> in the <strong>Advanced</strong> tab of your private space settings. This is the time the ingress controller waits for a response from your Mule application.</p></td>
</tr>
</tbody>
</table>

Migration impact.

- CloudHub 2.0 has a 15-second idle timeout, compared with the DLB’s 300-second default, and it isn’t configurable. This affects clients that use persistent connections (connection pools) with a client-side idle timeout higher than 15 seconds. For example, a client configured with a 60-second idle timeout works with the CloudHub 1.0 DLB (60s < 300s) but causes premature connection closures in CloudHub 2.0 (60s > 15s). Reduce the client-side idle timeout to a value below 15 seconds (for example, 10 seconds).
- The read-request timeout is hardcoded to 300 seconds and isn’t configurable. If a client takes longer than 300 seconds to send the complete request payload (for example, uploading a large file), CloudHub 2.0 drops the connection even if you configure a longer read-response timeout. For data transfers that exceed 300 seconds, break the request into smaller chunks or use an asynchronous processing pattern.
- For long-running synchronous requests that expect a response, the **Read Response Timeout** applies, not the idle timeout. Customize this value, up to 3,600 seconds, in the **Advanced** tab of your private space settings in Runtime Manager.
- If you front your private space with Flex Gateway, Flex Gateway has separate timeout policies (Stream Idle Timeout, Upstream Idle Timeout, Response Timeout) configurable through Anypoint API Manager or Flex Gateway declarative configuration. These policies don’t change the CloudHub 2.0 ingress timeouts.

For CloudHub 2.0 timeout configuration, see [Configure Private Space Advanced Settings](https://docs.mulesoft.com/cloudhub-2/ps-config-advanced) and [Limits in CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-limits).  
For Flex Gateway timeout policies, see [Configuring Timeouts in Connected Mode](https://docs.mulesoft.com/gateway/latest/flex-conn-timeout).

## [](#domains-and-tls-context-differences)Domains and TLS Context Differences

Compare domain, certificate, and TLS context configuration on the two platforms.

Details

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CloudHub</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">SSL termination happens at the DLB layer.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">SSL termination happens at the ingress load balancer layer.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The communication between the DLB and the Mule application is internal to the VPC.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Applications inside a private space communicate using the ingress load balancer via the internal endpoint. This depends on the application protocol.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Supported protocols:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><a href="https://help.salesforce.com/s/articleView?id=004205269&amp;type=1">TLS 1.1</a> (no longer supported)</p>
</li>
<li>
<p>TLS 1.2</p>
</li>
<li>
<p><a href="https://help.salesforce.com/s/articleView?id=001116412&amp;type=1">TLS 1.3</a></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Supported protocols:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>TLS 1.2</p>
</li>
<li>
<p>TLS 1.3</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">An application can have multiple endpoints, depending on the domain and TLS context configuration.</p></td>
</tr>
</tbody>
</table>

## [](#mutual-tls-differences)Mutual TLS Differences

Compare mTLS configuration, client-certificate validation, and certificate forwarding behavior.

Details

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CloudHub</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub doesn’t provide native mutual TLS (mTLS) capability. The Dedicated Load Balancer (DLB) handles mTLS at the infrastructure level, performing client certificate validation and forwarding certificate information to applications via HTTP headers.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 provides native mTLS with TLS contexts and truststores. Configure mTLS at the private space level with centralized management. CloudHub 2.0 also supports forward SSL, which forwards client certificate information to applications via HTTP headers.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub supports limited Certificate Authority (CA) certificates through the DLB. It accepts certificate files in PEM format only.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 provides dynamic certificate management, application-level <a href="https://docs.mulesoft.com/cloudhub-2/ps-config-domains#truststore" class="xref page">truststore</a> access, and in-place updates without redeployment. Upload truststore files in PEM and JKS formats.</p></td>
</tr>
</tbody>
</table>

## [](#url-rewriting-differences)URL Rewriting Differences

Compare DLB mapping rules with CloudHub 2.0 endpoint path and path-rewrite configuration.

Details

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CloudHub</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Implement URL rewriting at the DLB level using mapping rules. Configure a DLB to use this feature.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Implement URL rewrite at the application level using domains and endpoints for a more flexible, per-app configuration.</p></td>
</tr>
</tbody>
</table>

## [](#internal-application-communication-differences)Internal Application Communication Differences

Compare how applications communicate internally within a CloudHub VPC and a CloudHub 2.0 private space.

Details

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CloudHub</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The internal worker hostname <code>mule-worker-internal-&lt;app&gt;.&lt;region&gt;.cloudhub.io</code> resolves to the Mule worker’s internal IP address for VPC-internal communication.</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Use one of these three options:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>Internal endpoint: <code>&lt;app&gt;.internal-&lt;space-id&gt;.&lt;region&gt;.cloudhub.io</code></p>
</li>
<li>
<p>Custom internal endpoint: CNAME pointing to the internal endpoint. You can configure custom TLS contexts for internal endpoints that are only accessible via the private network.</p>
</li>
<li>
<p>Kubernetes service address: <code>&lt;app&gt;.&lt;envid&gt;.svc.cluster.local:${http.port}</code> for direct pod-to-pod communication within the same namespace (environment). This path isn’t highly available and bypasses the ingress load balancer, so use the internal endpoint instead unless you specifically need direct pod-to-pod routing.</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

## [](#application-differences)Application Differences

Compare application-level behavior for queues, logging, deployment configuration, sizing, clustering, and alerts.

Details

### Persistent VM Queues Vs. Anypoint MQ

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CloudHub</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub persistent queues store VM queue messages externally to the application. Use this feature mainly with VM components. Turn on CloudHub persistent queues on a per-application basis.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 doesn’t support persistent VM queues. All VM queue storage is ephemeral and lost on application restart or redeploy. For persistent messaging, use <a href="https://docs.mulesoft.com/mq/" class="xref page">Anypoint MQ</a>, which provides persistent message storage in cloud infrastructure. Anypoint MQ provides asynchronous message processing, event-driven architectures, and cross-application communication. Configure Anypoint MQ on a per-application basis with automatic scaling and high availability.</p>
<p class="tableblock">For batch jobs that used persistent queues in CloudHub, batch jobs in CloudHub 2.0 use <a href="https://docs.mulesoft.com/mule-runtime/latest/batch-processing-concept" class="xref page">Object Store v2</a> by default with no code changes required.</p></td>
</tr>
</tbody>
</table>

### Logging Differences

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CloudHub</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">During deployment, CloudHub automatically replaces the application archive’s <code>log4j2.xml</code> file with a predefined template. CloudHub uses the original <code>log4j2.xml</code> file only when you disable CloudHub logs.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 merges the <code>log4j2.xml</code> configuration file from the application archive with predefined appenders. These appenders send logs directly to Runtime Manager and Anypoint Monitoring, preserving custom appenders while enabling platform integration.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Download the application and runtime logs separately.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 merges application and runtime logs into a single log stream. To find runtime logs, download the application log and check for runtime-related messages.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub stores logs in the region where it was first deployed. If you move the app to another region, the logs remain stored in the initial deployment region. To reset this log retention configuration, delete and re-create the app.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 stores logs in the region where the application is currently deployed. You can’t move the app to a different region once deployed. To reset this log retention configuration, delete and re-create the app.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub has limited control over log forwarding.</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>If you deselect <strong>Forward application logs to Anypoint Platform</strong> within the app configuration in Runtime Manager:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>CloudHub 2.0 doesn’t forward application logs to Runtime Manager or Anypoint Monitoring.</p>
</li>
<li>
<p>The custom log appenders configured in your application continue to function normally (excluding file-based appenders).</p>
</li>
</ul>
</div>
<div class="paragraph">
<p>This provides more granular control over platform log forwarding.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">For more information, see <a href="https://help.salesforce.com/s/articleView?id=001117963&amp;type=1">CloudHub 1.0 Logging FAQ</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">For more information, see <a href="https://help.salesforce.com/s/articleView?id=001119527&amp;type=1">CloudHub 2.0 Logging FAQ</a></p></td>
</tr>
</tbody>
</table>

### Deployment Configuration Differences

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CloudHub</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Use maven and <code>pom.xml</code> configuration to deploy applications to CloudHub. See <a href="https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub" class="xref page">Deploy Applications to CloudHub Using the Mule Maven Plugin</a>.</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>App deployment with maven and <code>pom.xml</code> configuration takes two steps:</p>
</div>
<div class="olist arabic">
<ol class="arabic">
<li>
<p>Publish the artifact to Anypoint Exchange (<code>mvn clean deploy</code>).</p>
</li>
<li>
<p>Deploy the artifact to CloudHub 2.0 (<code>mvn clean deploy</code>, <code>-DmuleDeploy</code>).</p>
</li>
</ol>
</div>
<div class="paragraph">
<p>For more information, see <a href="https://docs.mulesoft.com/mule-runtime/latest/deploy-to-cloudhub-2" class="xref page">Deploy Applications to CloudHub 2.0 Using the Mule Maven Plugin</a>.</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The maximum size of a Mule application (ZIP or JAR) file is 200 MB.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The maximum size of a Mule application JAR file is 350 MB.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Names are unique per control plane.</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Names are unique per private space. CloudHub 2.0 adds a six-character unique ID to the application name that you specify in the public endpoint URL: <code>Myapp-uniq-id.shard.region.cloudhub.io</code></p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>uniq-id</code>: is a six-character value appended to the app name to ensure uniqueness.</p>
</li>
<li>
<p><code>shard</code>: is a six-digit value associated with the space (private or shared) the app is deployed to.</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">The DLB supports a maximum HTTP POST (payload) size of 200 MB.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">The maximum HTTP request size is 1 GB.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Use <a href="https://docs.mulesoft.com/cloudhub/deploying-to-cloudhub#copy-an-application-from-sandbox-to-production" class="xref page">Get From Sandbox</a> to promote an application from sandbox to production.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Get From Sandbox is not supported. Use CI/CD pipelines or the Mule Maven Plugin to promote applications between environments.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You can overwrite JVM parameters and override default JVM truststores with custom truststores.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Overwriting JVM parameters and overriding default JVM truststores with custom truststores are not supported.</p></td>
</tr>
</tbody>
</table>

### vCore Size Differences

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CloudHub</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">See <a href="https://docs.mulesoft.com/cloudhub/cloudhub-architecture#cloudhub-workers" class="xref page">CloudHub Workers</a>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">See <a href="https://docs.mulesoft.com/cloudhub-2/ch2-architecture#cloudhub-2-replicas" class="xref page">CloudHub 2.0 Replicas</a>.</p></td>
</tr>
</tbody>
</table>

CloudHub 2.0 provides a more granular resource capacity for applications. You can assign specific vCore increments (including 0.1, 0.2, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, and 4). This granularity helps match processing needs precisely and avoids forcing a jump from 0.2 to 1 vCores. Replicas with fewer than 1.0 vCores offer limited CPU and I/O suitable for smaller workloads, while those with one or more vCores provide performance consistency.

CloudHub 2.0 has no 8 or 16 vCore equivalent — size large CloudHub workers down into multiple replicas instead. Replicas are limited to 256 MB metaspace regardless of vCore size. Applications requiring more than the default 256 MB of `/tmp` storage should use 2 or more vCores.

### Worker Vs. Replica Differences

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CloudHub</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">A worker in CloudHub is a dedicated Amazon Elastic Compute Cloud (EC2) virtual machine instance that runs your Mule application. It functions as a full, independent virtual server with its own operating system, memory, CPU resources, and isolated runtime environment.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A replica in CloudHub 2.0 is a dedicated, containerized instance of Mule runtime engine that runs your integration application. Each replica provides complete isolation between applications with its own isolated environment, allocated memory (heap and total), CPU resources (vCores), and storage capacity.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">If you select <strong>Automatically restart application when not responding</strong>, CloudHub monitors the worker and automatically restarts the application if necessary.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 provides self-healing capabilities that automatically recover applications from both Mule process failures and underlying infrastructure failures. If either the Mule process or the infrastructure fails, CloudHub 2.0 automatically restarts the application on healthy infrastructure without your intervention. Application crash recovery is enabled by default.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Applications have a two-minute grace period before being marked as failed during startup.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Applications have a five-minute grace period before being marked as failed during startup. For more information, see <a href="https://docs.mulesoft.com/cloudhub-2/ch2-deploy#grace-period" class="xref page">Grace Period</a>.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Application bursting allows workers to temporarily exceed their allocated vCores during traffic spikes.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Application bursting depends on the resource usage of other applications deployed in the private space and is not guaranteed.</p></td>
</tr>
</tbody>
</table>

CloudHub application workers and CloudHub 2.0 application replicas of the same vCore size may differ in performance metrics and cannot be directly compared. When sizing replicas, use performance testing rather than assuming a 1:1 equivalence with CloudHub workers.

CloudHub worker

![Diagram showing the logic of a worker](/mulesoft/current/en-us/cloudhub/_images/worker-logical-rep.png)

CloudHub 2.0 replica

![Diagram showing the logic of a replica](/mulesoft/current/en-us/cloudhub/_images/replica-logical-rep.png)

### High Availability with Clustering

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CloudHub</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub doesn’t support Mule clustering. You can run multiple workers for scale and High Availability (HA), but they’re independent runtimes without cluster semantics. There’s no distributed in-memory state or cluster-aware components.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 supports Mule clustering. Multiple replicas of the same app form a managed cluster, enabling cluster-aware runtime behavior. This includes shared memory and distributed locking across runtime replicas. Clustering is active-active — all replicas process regular application traffic — but schedulers and polling sources are primary-only: only the primary replica runs them, and a secondary replica takes over if the primary goes down. Without clustering enabled, every replica runs schedulers and polling sources independently, which causes duplicate executions.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub scales applications by deploying multiple workers (up to eight) for each application. The SLB automatically distributes traffic across these workers. For applications that need shared state, store that state externally (for example, in a database or Object Store). Workers can’t share in-memory state.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 scales applications by deploying multiple replicas (up to sixteen) for each application. The platform’s cluster mode coordinates behavior across these replicas automatically. For applications with stateful requirements, use Mule’s native clustered features (such as clustered object stores and clustered caches) to maintain state across replicas.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub achieves HA with two or more workers. It supports availability across AZs, and the platform handles failover.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 provides fully managed HA. The platform automatically spreads replicas across two or more AZs, with round-robin HTTP load balancing and cluster-aware recovery. If you use the <a href="https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-vpc-upgrade" class="xref page">VPC upgrade tool</a>, the private space inherits the same number of AZs as the original CloudHub VPC.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub monitors workers and automatically performs restarts. Blue-green deployment at the DLB or SLB layer provides seamless cutover, but this process lacks cluster draining and coordination within the runtime.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 provides orchestrated restarts and rolling updates across replicas. Cluster-aware coordination minimizes impact during upgrades and failures.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">You manage worker counts and rely on external stores for shared state.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 provides fully managed clustering. Select replica counts, and the platform handles cluster formation, health, placement, and recovery.</p></td>
</tr>
</tbody>
</table>

### Alert Differences

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CloudHub</th>
<th class="tableblock halign-left valign-top">CloudHub 2.0</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub triggers custom alerts when your application sends notifications to Runtime Manager using Anypoint Connector for CloudHub (CloudHub Connector). For more information, see <a href="https://docs.mulesoft.com/cloudhub/custom-application-alerts" class="xref page">Custom Application Alerts</a>.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub 2.0 enables application deployment success and failure alerts. For custom alerting, CloudHub 2.0 leverages Anypoint Monitoring Alerts. For more information, see <a href="https://docs.mulesoft.com/cloudhub-2/ch2-config-app-alerts" class="xref page">Configuring Application Alerts</a>.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">In <a href="https://docs.mulesoft.com/monitoring/alerts-hf" class="xref page">Anypoint Monitoring</a>, you can set alerts for all apps simultaneously.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">In <a href="https://docs.mulesoft.com/monitoring/alerts-hf" class="xref page">Anypoint Monitoring</a>, you must set alerts for apps individually. Setting alerts for all apps simultaneously is not supported.</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CloudHub Insights provides basic application analytics and visibility.</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Insights is not supported. Use <a href="https://docs.mulesoft.com/monitoring/" class="xref page">Anypoint Monitoring</a> instead for application performance visibility and diagnostics.</p></td>
</tr>
</tbody>
</table>

## CloudHub Features Not Supported in CloudHub 2.0

The following features are not supported on CloudHub 2.0.

- TLS 1.0 and TLS 1.1 — CloudHub 2.0 supports TLS 1.2 and TLS 1.3 only.
- Custom notifications using the CloudHub Connector — use Email Connector or Anypoint Monitoring alerts instead.
- VPN between a CloudHub 1.0 VPC and a CloudHub 2.0 private space — use Transit Gateway or separate VPN connections instead.
- VPC peering — migrate to Transit Gateway or VPN before upgrading a VPC.
- Direct Connect — migrate to Transit Gateway or VPN before upgrading a VPC.
- Peering connections are not migrated when you upgrade a VPC. Delete them manually before or after the upgrade.

## Useful Migration Facts

The following details apply during migration.

- Default VPN HA — VPN connections are created with high availability by default.
- Transit Gateway is preserved when a private space is deleted — you can delete and recreate a private space without losing TGW attachments.
- Static IPs and AZ count — If your VPC is deployed across two AZs, it has two sets of inbound static IPs. When you upgrade, the private space inherits the same AZ count (2 AZs → 2 AZs). To use a different AZ count, create a new private space manually instead.
- Secure properties are write-only — You can change a secure property value but can’t read it back after creation. When migrating, re-enter the values in CloudHub 2.0 settings.
- Application name uniqueness — In CloudHub, app names are unique per control plane. In CloudHub 2.0, app names are unique per private space.
- Ingress logs — CloudHub 2.0 provides self-service access to ingress traffic logs through Anypoint Runtime Manager. Use Anypoint Monitoring for app monitoring and log management when available for your subscription tier.
- Internal load balancer — CloudHub 2.0’s internal ingress load balancer listens on HTTP (80) and HTTPS (443) only. Inbound protocols are limited to HTTP, HTTPS, and TCP (TCP only on newly created private spaces, not upgraded ones).

## [](#see-also)See Also

- [Migrate from CloudHub to CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-migration-overview)
- [Plan the Migration](https://docs.mulesoft.com/cloudhub-2/ch2-migration-plan)
- [Prepare Infrastructure](https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure)
- [Migrate Applications](https://docs.mulesoft.com/cloudhub-2/ch2-migration-apps)
- [Validate and Switch Traffic](https://docs.mulesoft.com/cloudhub-2/ch2-migration-validate)
- [Finalize and Decommission](https://docs.mulesoft.com/cloudhub-2/ch2-migration-finalize)
- [Troubleshoot Migration Issues](https://docs.mulesoft.com/cloudhub-2/ch2-migration-troubleshoot)