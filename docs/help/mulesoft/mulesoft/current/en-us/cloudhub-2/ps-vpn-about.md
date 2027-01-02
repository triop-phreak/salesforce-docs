---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 021324a1df224d482c3248681639f42c51d8299dee45fa5260875e05c5cdb7b2
title: Anypoint Virtual Private Network
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ps-vpn-about.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ps-vpn-about
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0fa9487ffb681d580d8b4e807cad1468d0e5afd56db6f9f626193ba1e1bd4c61
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
---

# Anypoint Virtual Private Network

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint VPN (virtual private network) creates a secure connection between your private space and
your on-premises network. Anypoint VPN enables apps running in the private space to access resources
in your on-premises data centers behind your corporate firewall.

You can create multiple site-to-site VPNs if required.

> [!NOTE] The number of VPNs you can create depends on the network connection entitlements available
> to your account. Contact your MuleSoft account representative if you don’t know how many network
> connection entitlements you have on your account.

Anypoint VPN supports site-to-site Internet Protocol security (IPsec) connections between the
private space and the VPN endpoint, a _gateway device_, a physical or software appliance located in
your network.

The MuleSoft side of the connection is an implementation of a virtual private gateway (VGW). The
MuleSoft VGW is associated with a single private space but can support up to 10 VPN connections.

> [!NOTE] MuleSoft implementation capabilities might vary from other VGW offerings.

![IPsec Tunnel Overview](/mulesoft/current/en-us/cloudhub-2/_images/ps-overview-ipsec.png)

To create an Anypoint VPN connection to your network, see
[Create a Connection to an External Network](https://docs.mulesoft.com/cloudhub-2/ps-create-configure#create-connection-to-external-network).

## Anypoint VPN Features

Each Anypoint VPN connection consists of two tunnels that enable you to connect to a single public
IP address at a remote location. To configure connectivity to an additional public IP address at a
remote location, you must create two VPN connections.

Routine maintenance can briefly disable one of the two tunnels of your VPN connection. Your VPN
connection automatically fails over to the second tunnel during this time, so access is not
interrupted. For this reason, you must configure both tunnels on your endpoint. Tunnel selection
depends on your VPN endpoint capabilities and the routing type selection.

The MuleSoft VGW implementation supports a maximum throughput of 1.25 Gbps. Multiple VPN connections
to the same private space share the throughput capabilities of a single VGW. The VPN connection
throughput depends on several factors, such as the capability of your VPN endpoint, the capacity of
the connection, the average packet size, the protocol, and network latency between the gateways.

Anypoint VPN also supports _high availability_, wherein each Anypoint VPN connection consists of two
endpoints to lessen the likelihood of connection failures.

## IPsec Settings

Anypoint VPN supports any combination of the following IPsec settings:

- IKE version 1

- IKE version 2 for route-based VPNs only

- AES 128 or 256-bit encryption operating in the CBC and GCM

- SHA or SHA-2 (256, 384, 512) hashing

- Diffie-Hellman Phase 1 groups 2, 14-24

- Diffie-Hellman Phase 2 groups 2, 5, 14-24

- Timeouts for IKEv1:

  - IKE (Phase 1) Lifetime: 28800 seconds (8 hours)

  - IPsec (Phase 2) Lifetime: 3600 seconds (1 hour)

- Timeouts for IKEv2:

  - IKE (Phase 1) Lifetime: 28000 seconds (7 hours and 50 minutes)

  - IPsec (Phase 2) Lifetime: 3000 seconds (50 minutes)

## Anypoint VPN Routing

Anypoint VPN supports dynamic or static routing for VPN connections.

Dynamic routing

Your device uses Border Gateway Protocol (BGP) to advertise routes to Anypoint VPN.

Use BGP routing if your device supports this protocol.

Static routing

You must specify the routes (subnets) in your network accessible through Anypoint VPN.

You can remove routes for static VPN connections.

### Anypoint VPN Routing Limitations

- A maximum of 95 route table entries is permitted per private space, regardless of the number of
  VPN connections.

  To avoid exceeding the limit, consolidate networks to the fewest number possible.

- You can’t add a route that matches a priority route (a route that your private network uses).

- Only one connection can use a route at a time.

  If you enter a non-local/Internet Gateway (IGW) route to a route table, CloudHub 2.0 warns that
  another connection uses the route.

- Routes should not overlap with existing routes.

  You receive a warning if you enter a route that overlaps with another route in the route table.

## Anypoint VPN Limitations

Anypoint VPN does not support these features and configurations:

- Network Address Translation (NAT)

- IPv6

- IKEv2 with policy-based VPNs

- Advertising a default route (0.0.0.0/0) over BGP or static routing

## Requirements for Static VPN Connections

To create a static VPN connection, your VPN endpoint must be able to:

- Establish IKE Security Associations using a Pre-Shared Key (PSK)

- Establish IPsec Security Associations in Tunnel mode

- Use any combination of IPsec settings that MuleSoft supports

- Fragment IP packets before encryption

  You must fragment packets that are too large to transmit. Your VPN device must be able to fragment
  packets before encapsulation.

- Use one Security Association (SA) pair per tunnel

  Anypoint VPN supports one unique SA pair per tunnel (a pair refers to one inbound and one outbound
  connection). Some policy-based devices create an SA for each ACL (access-control list) entry. In
  this situation, you must consolidate your rules and then filter unwanted traffic.

- Use IPsec Dead Peer Detection (DPD)

  DPD allows devices to rapidly identify when network conditions change. You can enable DPD on the
  MuleSoft endpoint using `DPD Interval: 10` and `DPD Retries: 3`.

- Allow asymmetric routing

  Asymmetric routing occurs when routing policies send traffic from your network to the private
  space through one tunnel and traffic returns from the private space through the other tunnel. The
  MuleSoft VPN endpoint selects the tunnel using an internal algorithm, making the return path
  dynamic. If your device uses an active/active tunnel configuration, you must allow asymmetric
  routing for each Anypoint VPN connection.

- For IPsec, enable perfect forward secrecy (PFS) with the above Phase 2 Diffie-Hellman groups

## Requirements for Dynamic VPN Connections

To create a dynamic VPN connection, in addition to the static VPN connection requirements, the VPN
endpoint must support:

- Establishing BGP peering

- Using route-based VPNs (bind tunnels to logical interfaces)

- For IPsec, enabling perfect forward secrecy (PFS) with the above Phase 2 Diffie-Hellman groups

## Anypoint VPN Recommendations

- Adjust the maximum segment size of TCP packets entering the VPN tunnel.

  VPN headers require additional space, which reduces the amount of space available for data.

  To limit the impact of this behavior, configure your endpoint with TCP MSS Adjustment: 1387 bytes.

- Reset the `DF` flag on packets.

  Packets might carry a Don’t Fragment (`DF`) flag, indicating that the packet must not be
  fragmented. Some VPN devices can override the `DF` flag and fragment packets unconditionally when
  required. If available, enable the setting `Clear Don’t Fragment (DF) Bit`.

## VPN High Availability

To ensure your applications and related operations are tolerant to Anypoint VPN updates or issues,
or individual customer gateway failures, implement high availability VPN connections. Set up a
redundant VPN connection to prevent losing connectivity if another VPN or connection device is
unavailable and allow for maintenance downtime.

The redundant VPN inherits some settings from the initial VPN configuration automatically. For
example, if the routing type for the initial VPN is dynamic (BGP), the redundant VPN is also
dynamic.

Other settings for the redundant VPN, such as the remote ASN for dynamic routing, include the values
from the initial VPN, but you can change the values.

To configure a redundant VPN connection, you must:

- Have two VPN endpoints available in your network that use different public IP addresses.

  Each gateway device supports a single VPN.

- Create two VPN connections in your private space.

### Configure High Availability with Anypoint VPN

The following example shows a high availability VPN topology using a single Anypoint VPC and two VPN
connections.

A MuleSoft Virtual Private Gateway (VGW) supports one Anypoint VPC association, but it supports up
to 10 VPN connections. You can locate your VPN Gateways in the same data center, or in different
physical locations.

![VPN High Availability Topology](/mulesoft/current/en-us/cloudhub-2/_images/vpn-ha-topology.png)

Use BGP routing to advertise the same routes via VPN-1 and VPN-2. See
[Anypoint VPN Path Selection using BGP Routing](https://help.salesforce.com/s/articleView?id=001116889&type=1)
for instructions on how to control path selection via the routing protocol.

In this scenario, the VPN Gateways are configured to prefer: VPN-1 Tunnel-1, then VPN-1 Tunnel-2,
then VPN-2 Tunnel-1, and finally VPN-2 Tunnel-2. This configuration produces an automatic failover
to another tunnel, and to another VPN in the event of a VPN connectivity issue. This makes the
Anypoint VPN solution more resilient and robust.

High availability VPN connections also support static routing, in which you establish a VPN-2 to
work as a redundant, standby connection in the event of a failure with VPN-1.

### How VPN Failover Works

Failover to a redundant VPN depends on the routing type:

- Dynamic (BGP)

- Static

Failover for dynamic or BGP VPNs is automatic. For static VPN failover, you must manually fail over
to the other available VPN by modifying the routes.

### VPN and Tunnel Status

New VPN connections that you create appear in the **Connections** section of the private space.
Initially, both VPN tunnels display DOWN while the infrastructure is created.

Depending on your configuration, tunnels might report a status of DOWN during normal operations.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Status</th><th>Tunnel 1/2</th><th>Description</th></tr></thead><tbody><tr><td><p><code>Pending</code></p></td><td><p><code>DOWN/DOWN</code></p></td><td><p>The VPN connection is recently created, and actions are pending in the background.</p><p>You might see this status for 10-15 minutes after creating a VPN.</p></td></tr><tr><td><p><code>Available</code></p></td><td><p><code>DOWN/DOWN</code></p></td><td><p>The VPN connection is created, but the remote side is not configured or is not sending traffic.</p></td></tr><tr><td><p><code>Available</code></p></td><td><p><code>Up/Up</code> or <code>Up/Down</code></p></td><td><p>The VPN connection is created, and the remote side established the connection successfully.</p><p>Tunnels operate in active/active or active/passive mode, depending on the routing configuration and your VPN device type.</p></td></tr><tr><td><p><code>Failed</code></p></td><td><p><code>DOWN/DOWN</code></p></td><td><p>The VPN connection is not created.</p><p>Delete the VPN and try again. If this failure recurs, contact MuleSoft Support.</p></td></tr></tbody></table>

## See Also

- [Creating Private Spaces](https://docs.mulesoft.com/cloudhub-2/ps-create-configure)

- [Private Network Region](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#private-network-region)

- [Configuring Firewall Rules to Manage Traffic to and from a Private Space](https://docs.mulesoft.com/cloudhub-2/ps-config-fw-rules)

- [Dynamic VPN Connection Requirements](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#dynamic-vpn-routing)

- [Static VPN Connection Requirements](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#static-vpn-routing)

- [Supported Gateway Devices](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#supported-gateway-devices)
