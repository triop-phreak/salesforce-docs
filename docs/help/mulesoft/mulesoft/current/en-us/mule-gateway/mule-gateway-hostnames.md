---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6e16b4787a270abbf895ecdba29e35ce16e1cbadc5ebd121f92302328dc3e1bf
title: Ports, IPs, and Hostnames to Allow
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-gateway/mule-gateway-hostnames.md
canonical_url: https://docs.mulesoft.com/mule-gateway/mule-gateway-hostnames
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a705e66d4d87602f2bcd03523eb341b9ce833b5c94b77985b1833f58c0185ded
description: MuleSoft Documentation Site
products:
  - Mule Gateway
latest: true
---
---
product: Mule Gateway
---

# Ports, IPs, and Hostnames to Allow

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You might need to add the Anypoint Platform hostnames and ports to an allowlist in your network so
that the Mule Gateway capabilities of the runtime can communicate with the online Anypoint Platform
APIs and services that are managed by MuleSoft.

The following table shows you the ports or IPs/hostnames to add to your allowlists to allow
communication between the Runtime Manager Agent and the Runtime Manager console:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Plane</th><th>Host</th><th>Port</th></tr></thead><tbody><tr><td><p><strong>US</strong></p></td><td><p><strong>anypoint.mulesoft.com</strong></p></td><td><p>443</p></td></tr><tr><td><p><strong>US</strong></p></td><td><p><strong>runtime-manager.anypoint.mulesoft.com</strong></p></td><td><p>443</p></td></tr><tr><td><p><strong>US</strong></p></td><td><p><strong>analytics-ingest.anypoint.mulesoft.com</strong></p></td><td><p>443</p></td></tr><tr><td><p><strong>US</strong></p></td><td><p><strong>data-authenticator.anypoint.mulesoft.com</strong></p></td><td><p>443</p></td></tr><tr><td><p><strong>US</strong></p></td><td><p><strong>exchange-files.anypoint.mulesoft.com</strong></p></td><td><p>443</p></td></tr><tr><td><p><strong>US</strong></p></td><td><p><strong>exchange2-asset-manager-kprod.s3.amazonaws.com</strong></p></td><td><p>443</p></td></tr><tr><td><p><strong>US-GOV</strong></p></td><td><p><strong>runtime-manager.gov.anypoint.mulesoft.com</strong></p></td><td><p>443</p></td></tr><tr><td><p><strong>US-GOV</strong></p></td><td><p><strong>data-authenticator.gov.anypoint.mulesoft.com</strong></p></td><td><p>443</p></td></tr><tr><td><p><strong>US-GOV</strong></p></td><td><p><strong>gov.anypoint.mulesoft.com</strong></p></td><td><p>443</p></td></tr><tr><td><p><strong>US-GOV</strong></p></td><td><p><strong>exchange-files.gov.anypoint.mulesoft.com</strong></p></td><td><p>443</p></td></tr><tr><td><p><strong>US-GOV</strong></p></td><td><p><strong>exchange2-asset-manager-kgprod.s3.us-gov-west-1.amazonaws.com</strong></p></td><td><p>443</p></td></tr><tr><td><p><strong>EU</strong></p></td><td><p><strong>eu1.anypoint.mulesoft.com</strong></p></td><td><p>443</p></td></tr><tr><td><p><strong>EU</strong></p></td><td><p><strong>runtime-manager.eu1.anypoint.mulesoft.com</strong></p></td><td><p>443</p></td></tr><tr><td><p><strong>EU</strong></p></td><td><p><strong>analytics-ingest.eu1.anypoint.mulesoft.com</strong></p></td><td><p>443</p></td></tr><tr><td><p><strong>EU</strong></p></td><td><p><strong>data-authenticator.eu1.anypoint.mulesoft.com</strong></p></td><td><p>443</p></td></tr><tr><td><p><strong>EU</strong></p></td><td><p><strong>exchange-files.eu1.anypoint.mulesoft.com</strong></p></td><td><p>443</p></td></tr><tr><td><p><strong>EU</strong></p></td><td><p><strong>exchange2-asset-manager-kprod-eu.s3.eu-central-1.amazonaws.com</strong></p></td><td><p>443</p></td></tr></tbody></table>

## See Also

- [Ports, IP Addresses, and Hostnames to Allow](https://docs.mulesoft.com/runtime-manager/rtm-agent-allowlists)
