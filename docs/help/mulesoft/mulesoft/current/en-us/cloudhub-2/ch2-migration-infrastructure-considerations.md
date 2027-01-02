---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 354f42106dfca093f97a92d62da12dd6cf48178d14b60a3190362b26e0abdf83
title: Infrastructure Considerations for Migration
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ch2-migration-infrastructure-considerations.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-considerations
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e7cf5536300d420729435f1ebfa501a09079bedc11770f5d248db6a7e1941e20
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
---

# Infrastructure Considerations for Migration

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Plan infrastructure changes required during migration, including DLB-to-ingress configuration,
cross-platform communication, static IP allowlists, Transit Gateway routing, and VPC configuration
boundaries.

## Migrate DLB Features to CloudHub 2.0 Ingress

DLB features such as URL mapping, mTLS, cipher suites, vanity domains, and allowlists map to
CloudHub 2.0 ingress equivalents. Some require configuration changes before you switch traffic.

<table><colgroup><col> <col></colgroup><thead><tr><th>DLB Feature</th><th>CloudHub 2.0 Equivalent</th></tr></thead><tbody><tr><td><p>URL mapping rules (Input Path / Output Path)</p></td><td><p>Configure per-app path and path-rewrite in the <strong>Ingress</strong> tab of each CloudHub 2.0 application. URL rewriting is now distributed (per-app) rather than centralized at the load balancer.</p></td></tr><tr><td><p>mTLS via DLB client certificate validation</p></td><td><p>Configure mTLS at the private space level via TLS contexts and truststores. Enable <strong>Forward SSL Session</strong> in the TLS context if your applications need the client certificate information via headers.</p></td></tr><tr><td><p>Cipher suites</p></td><td><p>Only custom TLS contexts support cipher suite customization. Cipher suites can’t be configured on the default CloudHub 2.0 TLS context — verify custom TLS contexts are configured before switching traffic.</p></td></tr><tr><td><p><code>*.cloudhub.io</code> vanity domain carry-over</p></td><td><p>The <code>*.cloudhub.io</code> endpoint carries over to the upgraded private space but can cause traffic outages if used during migration. Don’t route traffic through it; use a custom vanity domain instead.</p></td></tr><tr><td><p>DLB whitelist (allowlist rules)</p></td><td><p>Map DLB allowlist rules to private space ingress firewall rules. Each CIDR on the DLB allowlist becomes an inbound firewall rule on the private space.</p></td></tr><tr><td><p>DLB denylist (blocklist rules)</p></td><td><p>CloudHub 2.0 firewall rules are allow-only — there’s no deny equivalent. To block traffic, use allow-list only the CIDRs you trust, or block upstream with a WAF or Flex Gateway policy.</p></td></tr></tbody></table>

For additional DLB and ingress routing details, see
[Routing Capabilities Comparison](https://docs.mulesoft.com/cloudhub-2/ch2-migration-comparison#routing-capabilities-comparison).

## Enable Cross-Platform Communication

During a phased migration, configure routing, firewall rules, and TLS so CloudHub and CloudHub 2.0
applications can communicate across platforms.

### CloudHub 2.0 to CloudHub 1.0 (via DLB)

Your CloudHub 2.0 application can continue to use the same target URL to communicate with existing
CloudHub 1.0 applications — no endpoint changes are required. If communication uses a public IP
(such as a DLB vanity domain or the default `<app-name>.<region>.cloudhub.io` endpoint), traffic
continues to route through the internet.

If communication uses internal IPs (app-to-app calls within the same VPC), don’t assume this routing
continues to work unchanged after the upgrade. The upgrade removes VPC firewall rules for ports
other than `80`, `443`, and `30500`–`32500`, which drops rules for ports such as `8081`/`8082` that
internal app-to-app calls might depend on. Validate internal connectivity with the Network Tools
application after the upgrade, and recreate any dropped firewall rules the connection needs.

Because CloudHub 2.0 uses a separate infrastructure CIDR pool, the DLB also blocks traffic from
CloudHub 2.0 apps by default. You must add the CloudHub 2.0 CIDR ranges to the DLB allowlist.

#### Step 1: Add Infrastructure CIDR Ranges to the DLB Allowlist

The DLB blocks CloudHub 2.0 traffic until you add the CloudHub 2.0 infrastructure CIDR ranges to its
allowlist.

- `100.64.0.0/16`

- `100.66.0.0/16`

- `100.67.0.0/16`

- `100.68.0.0/16`

To update the DLB allowlist.

1.  In **Runtime Manager**, go to **CloudHub** > **Load Balancers**.

2.  Select your DLB.

3.  In the **Whitelists** tab, add each CIDR range.

4.  Save the configuration.

For more information about CloudHub 2.0 infrastructure CIDR ranges, see
[Infrastructure CIDR Pool](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#infra-cidr-pool).

#### Step 2: Verify DLB TLS Configuration

The DLB must support TLS 1.2+ for upstream connections from CloudHub 2.0.

1.  In **Runtime Manager**, go to **CloudHub** > **Load Balancers**.

2.  Select your DLB and review the **Upstream TLS** settings.

3.  Confirm that **TLS 1.2 or higher** is enabled as an upstream protocol.

> [!NOTE] TLS 1.1 is no longer supported. See
> [502 Bad Gateway Error When Switching Traffic (KA 005315578)](https://help.salesforce.com/s/articleView?id=005315578&type=1).

### CloudHub 1.0 to CloudHub 2.0

The way CloudHub 1.0 applications reach CloudHub 2.0 applications in an upgraded private space
depends on whether the target application was migrated or deployed new.

#### Migrated Applications

If the CloudHub 2.0 application is a migrated application (originally deployed to CloudHub 1.0 and
then migrated to CloudHub 2.0), the existing custom or vanity domain configured on your DLB
continues to work. When traffic is fully switched to CloudHub 2.0, requests from CloudHub 1.0
applications using that custom domain reach the migrated CloudHub 2.0 application without additional
configuration.

#### New Applications in an Upgraded Private Space

If you deploy a CloudHub 2.0 application to the upgraded private space and try to configure the same
custom or vanity domain endpoint for this new application, CloudHub 1.0 applications can’t reach it
using the custom domain.

> [!IMPORTANT] To work around this limitation, deploy the new application to CloudHub 1.0 first,
> then migrate it to CloudHub 2.0. This allows the application to use the existing custom or vanity
> domain and remain reachable from CloudHub 1.0 applications during migration.

#### General Configuration

Regardless of whether the target application was migrated or deployed new, configure the following
to allow CloudHub 1.0 traffic to reach the CloudHub 2.0 private space.

1.  Firewall rules: In the CloudHub 2.0 private space, add ingress firewall rules to allow traffic
    from the CloudHub 1.0 VPC CIDR range.

2.  TLS: Confirm that the CloudHub 2.0 app has a valid TLS context configured for HTTPS calls.

> [!NOTE] Verify with your network team whether traffic between the CloudHub VPC and CloudHub 2.0
> private space routes through the public internet or can use internal routing via VPN or Transit
> Gateway.

### Transit Gateway Configuration During Migration

If your CloudHub 1.0 VPC uses a Transit Gateway (TGW) for on-premises connectivity, then you need
both the existing CloudHub VPC TGW attachment and a new CloudHub 2.0 private space TGW attachment
during migration.

#### VPC Upgrade Path

If using the VPC upgrade tool, existing TGW connections transfer to the new CloudHub 2.0 private
space automatically. No additional TGW configuration is needed.

#### Manual Private Space Path

If you created a new private space manually (not using the VPC upgrade tool), your private space has
a different CIDR block from your existing VPC and doesn’t inherit any TGW connections. Attach the
new private space to your existing transit gateway. Refer to the instructions in
[Connect to a Transit Gateway](https://docs.mulesoft.com/cloudhub-2/ps-create-configure-tgw).

#### Hybrid Routing During Migration

If you created a new private space manually and attached it to the same transit gateway as your
CloudHub VPC, both attachments are active during the phased migration.

- On-premises systems reach CloudHub apps via VPC routes through the TGW.

- On-premises systems reach CloudHub 2.0 apps via private space routes through the TGW.

Confirm that TGW route tables include routes for both the VPC CIDR and the private space CIDR so
on-premises traffic reaches the correct attachment.

#### Validate TGW Connectivity

After attaching the transit gateway, test connectivity using the Network Tools application.

1.  Deploy Network Tools to the new private space.

2.  Use the **Socket** test to verify TCP connectivity to on-premises hosts through the TGW.

3.  Use the **Traceroute** test to confirm that the traffic path traverses the TGW.

For full TGW configuration steps, see
[Creating Transit Gateway Attachments](https://docs.mulesoft.com/cloudhub-2/ps-create-configure-tgw).

### Network Topology During Migration

During migration, your on-premises or cloud network connects to both the CloudHub 1.0 VPC and the
CloudHub 2.0 private space, and traffic flows between the two platforms through the DLB and the
private space ingress.

On-Premises / Cloud Network │ ├─── VPN/TGW ──→ CloudHub 1.0 VPC │ │ │ ├── CloudHub Workers │ └── DLB
(allowlists: 100.64.0.0/16, 100.66.0.0/16, │ 100.67.0.0/16, 100.68.0.0/16) │ └─── VPN/TGW ──→
CloudHub 2.0 Private Space │ ├── Ingress LB (firewall rules) └── Replicas

Cross-platform flows. CloudHub 2.0 app → DLB endpoint → CloudHub worker (requires DLB allowlist CIDR
ranges) CloudHub app → CloudHub 2.0 ingress endpoint → CloudHub 2.0 replica (requires PS firewall
rule)

### Validate Connectivity

Use the MuleSoft Network Tools application to confirm that CloudHub and CloudHub 2.0 applications
can reach each other.

1.  Deploy the Network Tools app to your VPC or private space.

2.  Use the **Socket** test to verify TCP connectivity between platforms.

3.  Use the **cURL** test to validate HTTP/HTTPS endpoint accessibility.

4.  Use the **DNS** test to confirm DNS resolution for DLB and ingress endpoints.

## Plan for Static IP Changes

Static IPs are allocated per application in CloudHub but per private space in CloudHub 2.0, which
affects the allowlists on your backend systems.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Aspect</th><th>CloudHub</th><th>CloudHub 2.0</th></tr></thead><tbody><tr><td><p>Outbound static public IPs</p></td><td><p>Per-application. Each app can have its own outbound static IP.</p></td><td><p>Per-private-space. All apps in a private space share the same set of outbound static IPs.</p></td></tr><tr><td><p>Inbound static public and private IPs</p></td><td><p>Available only through a DLB. Public inbound IPs are static. Private inbound IPs are dynamic.</p></td><td><p>Provided at the private space level. All apps in the same private space share inbound static IPs.</p></td></tr><tr><td><p>Unique IPs per app</p></td><td><p>Each app has its own inbound and outbound IPs (dynamic by default). Enable <strong>Static IPs</strong> in application settings to make the outbound public IP static.</p></td><td><p>Not available within a single private space. To have unique static IPs per application, deploy to a different private space.</p></td></tr></tbody></table>

### Impact on Backend System Allowlists

If backend systems (databases, SaaS APIs, on-premises services) have firewall rules that allow
traffic only from specific CloudHub 1.0 application static IPs, you must update those rules to allow
the new private space outbound IPs.

Planning checklist.

1.  Inventory all backend systems that allowlist traffic by source IP.

2.  For each system, record the current CloudHub 1.0 static IPs in use.

3.  After creating your CloudHub 2.0 private space, locate the private space’s outbound NAT IPs.

    - In **Runtime Manager**, go to **Private Spaces** > your space > **Network**.

4.  Update backend allowlists to include the new private space outbound IPs.

5.  During migration, keep the old CloudHub IPs and new CloudHub 2.0 IPs in backend allowlists until
    decommissioning is complete.

### Considerations

Per-application IP identification, IP allocation limits, and upgraded private spaces behave
differently in CloudHub 2.0.

- If a backend system uses per-app source IP to identify which app is calling, rather than only for
  access control, this model no longer works in CloudHub 2.0 because all apps share outbound IPs.
  Use mTLS client certificates or API keys for app-level identification instead.

- Static IP allocation in CloudHub 1.0 is limited to twice the number of production vCores in your
  subscription. CloudHub 2.0 doesn’t have this per-app limit — IPs are assigned per private space
  automatically.

- For private spaces created by upgrading a VPC, the **Network** tab may not display all outbound
  static IPs. If you need the complete list, contact MuleSoft Support with your organization ID and
  private space ID.

## Maintain Business Continuity During Migration

After the upgrade, your CloudHub VPC is locked for infrastructure changes, so make infrastructure
changes in the private space and plan for dual entitlements while both platforms run. Continue to
deploy and manage applications in your VPC during the migration.

Key constraints after upgrade.

- Your CloudHub dedicated VPC is locked for any changes to the infrastructure, including environment
  or business group associations, network connections, and internal DNS.

- Make any required infrastructure changes to the newly created private space.

- The upgrade process applies CloudHub 2.0 configuration changes to the CloudHub VPC.

- If your CloudHub VPC doesn’t have any network connections and you create new ones in your new
  CloudHub 2.0 private space after the upgrade, these new connections aren’t reflected in your
  CloudHub VPC.

- VPC peering connections aren’t migrated to the private space, and CloudHub 2.0 applications can’t
  use CloudHub 1.0 VPC peering. If you use VPC peering, migrate those connections to Transit Gateway
  or VPN before upgrading the VPC.

- The upgraded private space inherits the availability zone (AZ) count from the original VPC. A 2-AZ
  VPC upgrades to a 2-AZ private space; to use a different AZ count, create a new private space
  manually instead of using the upgrade tool.

- During migration, your organization uses entitlements for both CloudHub 1.0 (VPC, DLB, VPN/TGW)
  and CloudHub 2.0 (private space, ingress, VPN/TGW) simultaneously. Plan for double entitlements
  until you decommission CloudHub resources.

To avoid configuration drift, apply firewall rule changes in both the VPC and the private space
throughout the migration.

> [!WARNING] The migration removes VPC firewall rules for ports other than `80`, `443`, and `30500`
> to `32500`.

If you encounter infrastructure issues, see
[Infrastructure Issues](https://docs.mulesoft.com/cloudhub-2/ch2-migration-troubleshoot#troubleshoot-infrastructure) and
[VPC Upgrade Issues](https://docs.mulesoft.com/cloudhub-2/ch2-migration-troubleshoot#troubleshoot-vpc-upgrade).

## See Also

- [Plan the Migration](https://docs.mulesoft.com/cloudhub-2/ch2-migration-plan)

- [Migrate Applications](https://docs.mulesoft.com/cloudhub-2/ch2-migration-apps)

- [VPC Upgrade Issues](https://docs.mulesoft.com/cloudhub-2/ch2-migration-troubleshoot#troubleshoot-vpc-upgrade)

- [Infrastructure Issues](https://docs.mulesoft.com/cloudhub-2/ch2-migration-troubleshoot#troubleshoot-infrastructure)

- [Upgrade a VPC to a Private Space](https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-vpc-upgrade)

- [Creating Private Spaces](https://docs.mulesoft.com/cloudhub-2/ps-create-configure)

- [Gathering Required Setup Information](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info)

- [Configuring Firewall Rules to Manage Traffic to and from a Private Space](https://docs.mulesoft.com/cloudhub-2/ps-config-fw-rules)

- [Configuring Domains and Certificates (TLS Context) for a Private Space](https://docs.mulesoft.com/cloudhub-2/ps-config-domains)
