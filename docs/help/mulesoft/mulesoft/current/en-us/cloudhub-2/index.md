---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5aa1e5e9f45b5ee8b4ef915e315e2b3382b3cdbfdc823080bf9d635e4cc4d8e9
title: CloudHub 2.0 Overview
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/index.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 19407469e288e68aaccaf8c607b5ae15e7157b315c485d464973c305c0cbc547
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
---

# CloudHub 2.0 Overview

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

CloudHub 2.0 is a fully managed, containerized integration platform as a service (iPaaS) where you
can deploy APIs and integrations as lightweight containers in the cloud.

## Why Deploy on CloudHub 2.0?

CloudHub 2.0:

- Supports deployments across all MuleSoft regions.

- Dynamically scales infrastructure and built-in services up or down to support elastic transaction
  volumes.

- Builds in security policies, protecting your services and sensitive data with encrypted secrets,
  firewall controls, and restricted shell access.

- Encrypts certificates, passwords, and other sensitive configuration data at rest and in transit
  within Anypoint Platform.

- Provides a standardized isolation boundary by running each Mule instance and service as a separate
  container.

For CloudHub 2.0 pricing information, contact either your account executive or your account
development representative.

## CloudHub 2.0 Features by Control Plane

All CloudHub 2.0 features are supported across all control planes, with a few exceptions that vary
by deployment region:

- Deleting the default egress traffic route (0.0.0.0) can cause Anypoint Monitoring to fail in
  CloudHub 2.0.

- The endpoint URL format requires the region suffix or not before `cloudhub.io`.

- India Cloud, Australia Cloud, United Kingdom Cloud, Brazil Cloud, and control planes added after
  them use a different ingress controller. The same features are available, and HTTP header handling
  and path rewrite differ. US Cloud, EU Cloud, Canada Cloud, and Japan Cloud use the original
  ingress controller. See
  [Ingress Behavior Differences by Control Plane](https://docs.mulesoft.com/cloudhub-2/ch2-deploy-private-space#ingress-behavior-by-control-plane).

<table><colgroup><col> <col> <col> <col> <col> <col> <col> <col> <col></colgroup><thead><tr><th>CloudHub 2.0 Features</th><th>US Cloud</th><th>EU Cloud</th><th>Canada Cloud</th><th>Japan Cloud</th><th>India Cloud</th><th>Australia Cloud</th><th>United Kingdom Cloud</th><th>Brazil Cloud</th></tr></thead><tbody><tr><td><p>Deleting the Default Route</p></td><td><p>Available</p></td><td><p>Available</p></td><td><p>Available</p></td><td><p>Available</p></td><td><p>Available</p></td><td><p>Available</p></td><td><p>Available</p></td><td><p>Available</p></td></tr><tr><td><p>Endpoints URL Format</p></td><td><p>No region suffix: <code><a href="https://*.10u6w7.usa-e1.cloudhub.io">https://*.10u6w7.usa-e1.cloudhub.io</a></code></p></td><td><p>Needs region suffix: <code><a href="https://*.10u6w7.usa-e1.eu1.cloudhub.io">https://*.10u6w7.usa-e1.eu1.cloudhub.io</a></code></p></td><td><p>Needs region suffix: <code><a href="https://*.10u6w7.can-c1.ca1.cloudhub.io">https://*.10u6w7.can-c1.ca1.cloudhub.io</a></code></p></td><td><p>Needs region suffix: <code><a href="https://*.10u6w7.jpn-e1.jp1.cloudhub.io">https://*.10u6w7.jpn-e1.jp1.cloudhub.io</a></code></p></td><td><p>Needs region suffix: <code><a href="https://*.10u6w7.ind-w1.in1.cloudhub.io">https://*.10u6w7.ind-w1.in1.cloudhub.io</a></code></p></td><td><p>Needs region suffix: <code><a href="https://*.10u6w7.aus-s1.au1.cloudhub.io">https://*.10u6w7.aus-s1.au1.cloudhub.io</a></code></p></td><td><p>Needs region suffix: <code><a href="https://*.10u6w7.gbr-e1.gb1.cloudhub.io">https://*.10u6w7.gbr-e1.gb1.cloudhub.io</a></code></p></td><td><p>Needs region suffix: <code><a href="https://*.10u6w7.bra-s1.br1.cloudhub.io">https://*.10u6w7.bra-s1.br1.cloudhub.io</a></code></p></td></tr></tbody></table>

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

- [Features of CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-features)

- [Creating Private Spaces](https://docs.mulesoft.com/cloudhub-2/ps-create-configure)

- [Private Network Region](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#private-network-region)
