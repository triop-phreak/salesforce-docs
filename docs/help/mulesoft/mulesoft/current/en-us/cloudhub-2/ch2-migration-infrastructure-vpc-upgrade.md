---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a78d50897cff6420a4494b36d07d3729b9c50223a0408dc79a8726e1b5046c83
title: Upgrade a VPC to a Private Space
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ch2-migration-infrastructure-vpc-upgrade.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-vpc-upgrade
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 16ec1b185e6de9f09e4bcaaad0281a5be5ebaa7d3cb1607e8c2cb3e0968ca028
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
---

# Upgrade a VPC to a Private Space

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use the VPC upgrade tool to create a CloudHub 2.0 private space that retains an eligible CloudHub
VPC configuration. Confirm eligibility, account for the VPC lock and rollback boundary, run the
upgrade, and validate the resulting private space.

The tool provisions a CloudHub 2.0 private space by cloning the configuration of an eligible
CloudHub dedicated VPC and using the same CIDR block. Existing Transit Gateway (TGW) and VPN
connections transfer to the new CloudHub 2.0 private space.

The default CloudHub certificates are configured as part of the private space’s default
certificates. The Dedicated Load Balancer (DLB) custom domains of the migrated VPC are created as
part of the private space’s custom TLS certificates.

> [!IMPORTANT] Private spaces created by the VPC upgrade tool don’t support inbound Private Link. If
> you require inbound Private Link, use
> [create a new private space](https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-new-space).

![](https://play.vidyard.com/ntztWgqFZA5xmKc1rXQU2C.jpg)

For additional context, see the blog post
[Upgrade from CloudHub 1.0 to CloudHub 2.0 With Our In-App Upgrade Tool](https://blogs.mulesoft.com/news/upgrade-to-cloudhub-2-0-with-our-in-app-upgrade-tool/).

## Step 1: Complete the Eligibility Checklist

Before starting the upgrade, confirm that your VPC meets these eligibility requirements.

- VPC has at least 25% free space and 100+ available IP addresses per subnet.

- No legacy VPNs configured.

- No Direct Connect or VPC Peering (migrate to Transit Gateway or VPN first).

- No TLS 1.1 ciphers that can’t be carried over (ECDHE-ECDSA-AES128-SHA1, ECDHE-ECDSA-AES256-SHA1,
  ECDHE-RSA-AES128-SHA1, ECDHE-RSA-AES256-SHA1).

- Default VPC configuration is disabled.

For the complete eligibility checklist, see
[Understand Upgrade Eligibility](#understand-eligibility).

## Step 2: Review Environment Association

During the upgrade, the environments associated with your VPC remain synchronized with the
environments associated with the upgraded CloudHub 2.0 private space to avoid configuration drift.

Key considerations.

- In CloudHub 2.0, an environment can be associated with multiple private spaces. In CloudHub, one
  environment can only be associated with one VPC in a given region.

- Bulk environment association for an upgraded private space can result in all environments in the
  same region getting associated with the underlying VPC. If those environments were previously
  associated with other CloudHub 1.0 VPCs, they get disassociated.

> [!WARNING] The upgrade tooling doesn’t support the upgrade of a default VPC. To proceed with the
> upgrade, disable the default VPC configuration.

For full details, see [Understand Environment Association](#understand-environment-association).

## Step 3: Run the Upgrade

Start the upgrade from Runtime Manager, name the new private space, and create it.

1.  From **Anypoint Platform**, select **Runtime Manager** > **Upgrade**.

2.  Click **Upgrade Now** in the **Upgrade Status** column for the VPC to upgrade.

    The **Upgrade to CloudHub 2.0** review page displays the configurations currently available in
    your VPC and the configurations created during the upgrade.

3.  Click **Next** to continue.

4.  Provide a name for the new private space.

    Optionally, specify [reserved CIDRs](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#cidr-block) to connect to your new
    private space.

5.  Click **Create** to create the new private space.

    The upgrade process takes about 15 to 30 minutes.

The tool validates.

- CIDR block compatibility

- Firewall rules migration

- Associated DLB configurations

Existing CloudHub applications continue running uninterrupted during the upgrade.

> [!NOTE] If you create a VPN to provision your CloudHub VPC, wait until the newly created VPN
> status shows as available before migrating your VPC to a CloudHub 2.0 private space.

As soon as the upgrade process starts, the upgraded VPC is locked for any further updates.

To cancel the upgrade before private-space provisioning completes, click **Cancel Upgrade**. The
system deletes the newly created private space and unlocks your VPC.

After the private space is provisioned, the **Cancel Upgrade** button no longer appears. To roll
back, delete the private space.

## Step 4: Validate the Private Space Upgrade

Verify that the private space, its network connections, and its security configuration match your
VPC.

- Confirm that the private space appears under **Runtime Manager** > **Private Spaces**.

- Verify that [egress rules](https://docs.mulesoft.com/cloudhub-2/ps-config-app-level-egress) are applied correctly.

- Verify that [firewall rules](https://docs.mulesoft.com/cloudhub-2/ps-config-fw-rules) are correctly copied and that outgoing firewall
  rules allow necessary destinations while restricting other destinations.

- Verify that Transit Gateway and VPN connections are stable.

- Verify that DNS resolution works for both internal and external services.

- Check that DLB certificates transferred successfully. If certificates are missing or your apps
  require specific TLS configurations, then manually add TLS contexts using the **Domains & TLS**
  tab.

> [!IMPORTANT] The VPC upgrade tool migrates DLB certificates on a best-effort basis only. Verify
> that all certificates are present after the upgrade.

If the upgrade fails, see [VPC Upgrade Issues](https://docs.mulesoft.com/cloudhub-2/ch2-migration-troubleshoot#troubleshoot-vpc-upgrade).

## Enable CloudHub 2.0 Apps to Communicate with CloudHub Apps via DLB

Anypoint Platform reserves the CloudHub 2.0 infrastructure CIDR `100.67.0.0/16`. Include this CIDR
in the DLB allowlist so CloudHub 2.0 applications can reach CloudHub applications through the DLB.

> [!WARNING] The DLB allowlist doesn’t display `100.67.0.0/16`, even when the CIDR is active. Each
> time you add or update the allowlist, include `100.67.0.0/16` again. If you save the allowlist
> without this CIDR, Anypoint Platform removes it and CloudHub 2.0 to CloudHub connectivity through
> the DLB can be interrupted.

For the other infrastructure CIDR ranges and the steps to update the allowlist, see
[Infrastructure Considerations for Migration](https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure-considerations).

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
