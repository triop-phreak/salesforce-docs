---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a8ad2c0a00d8865641e2befbb94d74bba732c571ae37e14b2185b7aa8f86cd2f
title: Control Plane Hostnames and Allowlists
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/control-planes/control-plane-hostnames-allowlists.md
canonical_url: https://docs.mulesoft.com/control-planes/control-plane-hostnames-allowlists
source_site: docs.mulesoft.com
content_type: documentation
content_hash: deba1b6d062c5d365ec76ebc156a6a1c979cf164a1dcbcc396fddd3ff56a16f3
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Control Planes
latest: true
---
---
product: Anypoint Platform Control Planes
---

# Control Plane Hostnames and Allowlists

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use these hostnames when you allowlist outbound access to an Anypoint Platform control plane, when
you pass `--region` to `amc_setup`, or when you set `anypoint.platform.base_uri`. Set
`anypoint.platform.analytics_base_uri` only for US Cloud and EU Cloud. API Analytics isn’t available
on Canada Cloud, Brazil Cloud, Japan Cloud, India Cloud, Australia Cloud, or United Kingdom Cloud,
so those control planes don’t have an analytics ingest host.

When you set `anypoint.platform.base_uri` or `anypoint.platform.analytics_base_uri`, prefix the host
with `https://`. See
[Configuring Mule to Access Anypoint Platform Control Planes](https://docs.mulesoft.com/control-planes/configuring-mule-control-planes).

For MuleSoft Government Cloud hostnames, see
[Adding Ports, IPs, and Hostnames for Runtime Manager Agent](https://docs.mulesoft.com/hybrid-standalone/configure-ports-ips)
and [MuleSoft Government Cloud Overview](https://docs.mulesoft.com/gov-cloud/). For MuleSoft Government Cloud Plus, see
[Access MuleSoft Government Cloud Plus](https://docs.mulesoft.com/govcloud-plus/gov-cloud-plus-access). Anypoint Platform
PCE uses the hosts you configure when you install PCE. See
[Anypoint Platform PCE](https://docs.mulesoft.com/private-cloud/latest/).

## Control Plane Hostnames

Allow outbound HTTPS (port 443) to these hosts, substituting the row for your cloud. For Hybrid
Standalone deployments in Hyperforce regions (Canada, Brazil, Japan, India, Australia, United
Kingdom), the Runtime Manager endpoint uses port 8443.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Cloud</th><th>Platform URL</th><th>Analytics ingest</th><th>Runtime Manager</th><th><code>amc_setup --region</code></th></tr></thead><tbody><tr><td><p>US Cloud (default)</p></td><td><p><code>anypoint.mulesoft.com</code></p></td><td><p><code>analytics-ingest.anypoint.mulesoft.com</code></p></td><td><p><code>runtime-manager.anypoint.mulesoft.com</code></p></td><td><p>Omit, or <code>prod</code></p></td></tr><tr><td><p>EU Cloud</p></td><td><p><code>eu1.anypoint.mulesoft.com</code></p></td><td><p><code>analytics-ingest.eu1.anypoint.mulesoft.com</code></p></td><td><p><code>runtime-manager.eu1.anypoint.mulesoft.com</code></p></td><td><p><code>eu1</code></p></td></tr><tr><td><p>Canada Cloud</p></td><td><p><code>ca1.platform.mulesoft.com</code></p></td><td><p>Not available</p></td><td><p><code>runtime-manager.ca1.platform.mulesoft.com</code></p></td><td><p>Copy the command Runtime Manager generates when you add a server.</p></td></tr><tr><td><p>Brazil Cloud</p></td><td><p><code>br1.platform.mulesoft.com</code></p></td><td><p>Not available</p></td><td><p><code>runtime-manager.br1.platform.mulesoft.com</code></p></td><td><p>Copy the command Runtime Manager generates when you add a server.</p></td></tr><tr><td><p>Japan Cloud</p></td><td><p><code>jp1.platform.mulesoft.com</code></p></td><td><p>Not available</p></td><td><p><code>runtime-manager.jp1.platform.mulesoft.com</code></p></td><td><p>Copy the command Runtime Manager generates when you add a server.</p></td></tr><tr><td><p>India Cloud</p></td><td><p><code>in1.platform.mulesoft.com</code></p></td><td><p>Not available</p></td><td><p><code>runtime-manager.in1.platform.mulesoft.com</code></p></td><td><p>Copy the command Runtime Manager generates when you add a server.</p></td></tr><tr><td><p>Australia Cloud</p></td><td><p><code>au1.platform.mulesoft.com</code></p></td><td><p>Not available</p></td><td><p><code>runtime-manager.au1.platform.mulesoft.com</code></p></td><td><p>Copy the command Runtime Manager generates when you add a server.</p></td></tr><tr><td><p>United Kingdom Cloud</p></td><td><p><code>gb1.platform.mulesoft.com</code></p></td><td><p>Not available</p></td><td><p><code>runtime-manager.gb1.platform.mulesoft.com</code></p></td><td><p>Copy the command Runtime Manager generates when you add a server.</p></td></tr></tbody></table>

### Hybrid Standalone Port Requirements for Hyperforce Regions

For Hybrid Standalone deployments in Hyperforce regions (Canada, Brazil, Japan, India, Australia,
and United Kingdom), the Runtime Manager endpoint requires port 8443 instead of port 443. Ensure
your firewall rules include:

- `runtime-manager.<region>.platform.mulesoft.com:8443` (where `<region>` is `ca1`, `br1`, `jp1`,
  `in1`, `au1`, or `gb1`)

These endpoints support mTLS and WebSocket connections, consistent with US and EU deployments.

Don’t allowlist Anypoint Platform services by a single IP address. Some addresses are assigned
dynamically and can change.

## Allowlists and Endpoints by Runtime Plane

For ports, extra hostnames, and application endpoints, use the product topic for that runtime:

- CloudHub 2.0:
  [Runtime Plane Regions and DNS Records](https://docs.mulesoft.com/cloudhub-2/ch2-architecture#regions-and-dns-records)
  and
  [Configuring Endpoints and Paths for Apps Deployed to a Private Space](https://docs.mulesoft.com/cloudhub-2/ch2-config-endpoints-paths)

- CloudHub: [CloudHub Networking Guide](https://docs.mulesoft.com/cloudhub/cloudhub-networking-guide) and
  [Dedicated Load Balancer Allowlists](https://docs.mulesoft.com/cloudhub/lb-allowlists)

- Runtime Fabric:
  [Configuring Your Network to Support Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/install-self-managed-network-configuration)

- API gateway: [Ports, IPs, and Hostnames to Allow](https://docs.mulesoft.com/mule-gateway/mule-gateway-hostnames)

- Hybrid Standalone:
  [Adding Ports, IPs, and Hostnames for Runtime Manager Agent](https://docs.mulesoft.com/hybrid-standalone/configure-ports-ips)

## See Also

- [Anypoint Platform Control Planes Overview](https://docs.mulesoft.com/control-planes/)

- [Creating and Deploying Mule Apps](https://docs.mulesoft.com/control-planes/creating-and-deploying-mule-apps)

- [Configuring Mule to Access Anypoint Platform Control Planes](https://docs.mulesoft.com/control-planes/configuring-mule-control-planes)

- [Access MuleSoft Government Cloud Plus](https://docs.mulesoft.com/govcloud-plus/gov-cloud-plus-access)
