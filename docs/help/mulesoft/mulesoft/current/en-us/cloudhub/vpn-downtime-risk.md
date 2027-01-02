---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 09726db1fa9b5f2746959758836de5af65cda5990e5a57988698dee142cb1423
title: Anypoint VPN downtime risk
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub/vpn-downtime-risk.md
canonical_url: https://docs.mulesoft.com/cloudhub/vpn-downtime-risk
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7869d6814f26652d89bbbf18218419f45dc11726d2c9ed62c3451f968029dc81
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
---
product: CloudHub
---

# Anypoint VPN downtime risk

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Every VPN provisioned in Mulesoft has an associated risk that depends on the state of the VPN
tunnels.

For high downtime risk VPNs, deploy a [high-availability VPN](https://docs.mulesoft.com/cloudhub/vpn-high-availability) solution to
avoid any downtime associated with AWS-delivered auto-updates. See
[VPN Maintenance](https://docs.mulesoft.com/cloudhub/vpn-maintenance) for more details.

## Downtime Risk types

VPN downtime risk depends on the number of UP tunnels.

There are three types of downtime risks:

- UNAVAILABLE

- LOW

- HIGH

If both tunnels of the VPN are down, the VPN downtime risk is **UNAVAILABLE**, since no data is
going through the VPN.

If the VPN has one tunnel UP and the other one DOWN, then the VPN has **HIGH** downtime risk.

If the VPN has both tunnels UP, then the VPN has **LOW** downtime risk.

## Check the VPN Risk in Anypoint Platform

You can check the downtime risk associated with your VPNs in Anypoint Platform.

To check your VPN downtime risk:

1.  Sign in to Anypoint Platform.

2.  Go to Runtime Manager.

3.  Open the **VPNs** tab.

4.  Check the **Downtime Risk** column for your VPN.

![VPN Downtime Risk UI](/mulesoft/current/en-us/cloudhub/_images/vpn-downtime-risk.png)

## See Also

- [Anypoint VPN High Availability](https://docs.mulesoft.com/cloudhub/vpn-high-availability)

- [VPN Maintenance](https://docs.mulesoft.com/cloudhub/vpn-maintenance)

- [Using Redundant Site-to-Site VPN Connections to Provide Failover](https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-redundant-connection.html)
