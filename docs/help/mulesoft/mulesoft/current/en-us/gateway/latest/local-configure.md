---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 126641fedda515482a6c94c871a0e473d42917109243f79d853163e75f366aa6
title: Configuring Omni Gateway in Local Mode
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/local-configure.md
canonical_url: https://docs.mulesoft.com/gateway/latest/local-configure
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c0282501cc981e64d0144897c302d218e29bbcd2f7d96453eb264fd09024e32c
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.15"
latest: true
---
---
product: Omni Gateway
version: 1.15
is-latest-version: true
---

# Configuring Omni Gateway in Local Mode

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

- [Configure Replicas](https://docs.mulesoft.com/gateway/latest/local-rep-run) - Omni Gateway enables you to create replicas, which are
  instances of Omni Gateway. By default, Omni Gateway runs as a single replica. Running multiple
  replicas enables scaling, load balancing, and high availability.

- [Configure TLS Context](https://docs.mulesoft.com/gateway/latest/local-tls-config) - Omni Gateway enables you to configure a TLS context to
  support regular TLS and mTLS in both inbound and outbound directions.

- [Configure Shared Storage](https://docs.mulesoft.com/gateway/latest/local-shared-storage-config) - Omni Gateway enables you to configure
  shared storage for distributed caching and rate limiting policies.

- [Configure a Forward Proxy](https://docs.mulesoft.com/gateway/latest/local-forward-proxy) - Omni Gateway enables you to configure a forward
  proxy to route external HTTP connections through a proxy connection.

- [Configure a Liveness Check](https://docs.mulesoft.com/gateway/latest/local-readiness-liveness) - Omni Gateway enables you to run a
  liveness check command to test gateway health. Additionally, Omni Gateways deployed on Kubernetes
  include a liveness probe to automatically restart pods after a specified number of failed checks.

- [Configure PROXY Protocol](https://docs.mulesoft.com/gateway/latest/local-proxy-protocol) - Omni Gateway supports PROXY protocol to
  perserve client IP address when servicing multi-layer connections.

- [Configure Distributed Tracing](https://docs.mulesoft.com/gateway/latest/local-tracing-config) - Omni Gateway enables you to configure
  distributed tracing for your APIs.

Refer to the [Declarative Configuration Reference Guide](https://docs.mulesoft.com/gateway/latest/local-configuration-reference-guide) for
information about configuring Omni Gateway via declarative configuration files.
