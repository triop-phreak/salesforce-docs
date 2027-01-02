---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e2a6776aa0955f8d498f6d798d59ac6c6bb6a49c6f50a18b22310a97605d11e5
title: Configuring Omni Gateway in Local Mode
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.13/local-configure.md
canonical_url: https://docs.mulesoft.com/gateway/1.13/local-configure
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 63083d18f86f54292ba4032de2693d45bbdb6567f6e0e330126188a0a7ae78bf
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.13"
latest: false
---
---
product: Omni Gateway
version: 1.13
---

# Configuring Omni Gateway in Local Mode

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

- [Configure Replicas](https://docs.mulesoft.com/gateway/1.13/local-rep-run) - Omni Gateway enables you to create replicas, which are
  instances of Omni Gateway. By default, Omni Gateway runs as a single replica. Running multiple
  replicas enables scaling, load balancing, and high availability.

- [Configure TLS Context](https://docs.mulesoft.com/gateway/1.13/local-tls-config) - Omni Gateway enables you to configure a TLS context to
  support regular TLS and mTLS in both inbound and outbound directions.

- [Configure Shared Storage](https://docs.mulesoft.com/gateway/1.13/local-shared-storage-config) - Omni Gateway enables you to configure
  shared storage for distributed caching and rate limiting policies.

- [Configure a Forward Proxy](https://docs.mulesoft.com/gateway/1.13/local-forward-proxy) - Omni Gateway enables you to configure a forward
  proxy to route external HTTP connections through a proxy connection.

- [Configure a Liveness Check](https://docs.mulesoft.com/gateway/1.13/local-readiness-liveness) - Omni Gateway enables you to run a
  liveness check command to test gateway health. Additionally, Omni Gateways deployed on Kubernetes
  include a liveness probe to automatically restart pods after a specified number of failed checks.

- [Configure PROXY Protocol](https://docs.mulesoft.com/gateway/1.13/local-proxy-protocol) - Omni Gateway supports PROXY protocol to
  perserve client IP address when servicing multi-layer connections.

- [Configure Distributed Tracing](https://docs.mulesoft.com/gateway/1.13/local-tracing-config) - Omni Gateway enables you to configure
  distributed tracing for your APIs.

Refer to the [Declarative Configuration Reference Guide](https://docs.mulesoft.com/gateway/1.13/local-configuration-reference-guide) for
information about configuring Omni Gateway via declarative configuration files.
