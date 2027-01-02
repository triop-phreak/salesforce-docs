---
product: CloudHub 2.0
---

# Prepare Infrastructure

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Prepare CloudHub 2.0 infrastructure before migrating apps. Select a manually created private space
or upgrade an eligible VPC, then complete the required network and security configuration.

## Choose Your Path

Choose a path based on whether your VPC meets the upgrade eligibility requirements.

- [Create a New Private Space Manually](ch2-migration-infrastructure-new-space) when the VPC isn’t
  eligible for upgrade or CloudHub 2.0 requires a different CIDR block. Create a private space with
  its own CIDR block, network connections, and firewall rules.

- [Upgrade a VPC to a Private Space](ch2-migration-infrastructure-vpc-upgrade) when the VPC meets
  all [eligibility requirements](ch2-migration-infrastructure-vpc-upgrade#understand-eligibility)
  and you want to retain the existing infrastructure configuration. The upgrade tool clones the VPC
  CIDR block, firewall rules, VPN or TGW connections, and DLB certificates into a CloudHub 2.0
  private space.

## Review Infrastructure Considerations

Whichever path you choose, review how DLB features map to CloudHub 2.0 ingress, how CloudHub and
CloudHub 2.0 applications communicate, how static IPs change, and how to maintain business
continuity. See
[Infrastructure Considerations for Migration](ch2-migration-infrastructure-considerations).

## See Also

- [Plan the Migration](ch2-migration-plan)

- [Migrate Applications](ch2-migration-apps)

- [VPC Upgrade Issues](ch2-migration-troubleshoot#troubleshoot-vpc-upgrade)

- [Infrastructure Issues](ch2-migration-troubleshoot#troubleshoot-infrastructure)

- [Upgrade a VPC to a Private Space](ch2-migration-infrastructure-vpc-upgrade)

- [Creating Private Spaces](ps-create-configure)

- [Gathering Required Setup Information](ps-gather-setup-info)

- [Configuring Firewall Rules to Manage Traffic to and from a Private Space](ps-config-fw-rules)

- [Configuring Domains and Certificates (TLS Context) for a Private Space](ps-config-domains)
