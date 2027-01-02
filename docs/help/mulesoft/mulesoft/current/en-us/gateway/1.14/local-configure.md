---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4461be427385bb03484122400911c0fd68afd22550f01f6b85f619e03f016883
title: Configuring Omni Gateway in Local Mode
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.14/local-configure.md
canonical_url: https://docs.mulesoft.com/gateway/1.14/local-configure
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0ec973545d742705274df84ce57a637d6643c41b89ba6e27d18e81d656c0fd18
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.14"
latest: false
---
---
product: Omni Gateway
version: 1.14
---

# Configuring Omni Gateway in Local Mode

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

- [Configure Replicas](https://docs.mulesoft.com/gateway/1.14/local-rep-run) - Omni Gateway enables you to create replicas, which are
  instances of Omni Gateway. By default, Omni Gateway runs as a single replica. Running multiple
  replicas enables scaling, load balancing, and high availability.

- [Configure TLS Context](https://docs.mulesoft.com/gateway/1.14/local-tls-config) - Omni Gateway enables you to configure a TLS context to
  support regular TLS and mTLS in both inbound and outbound directions.

- [Configure Shared Storage](https://docs.mulesoft.com/gateway/1.14/local-shared-storage-config) - Omni Gateway enables you to configure
  shared storage for distributed caching and rate limiting policies.

- [Configure a Forward Proxy](https://docs.mulesoft.com/gateway/1.14/local-forward-proxy) - Omni Gateway enables you to configure a forward
  proxy to route external HTTP connections through a proxy connection.

- [Configure a Liveness Check](https://docs.mulesoft.com/gateway/1.14/local-readiness-liveness) - Omni Gateway enables you to run a
  liveness check command to test gateway health. Additionally, Omni Gateways deployed on Kubernetes
  include a liveness probe to automatically restart pods after a specified number of failed checks.

- [Configure PROXY Protocol](https://docs.mulesoft.com/gateway/1.14/local-proxy-protocol) - Omni Gateway supports PROXY protocol to
  perserve client IP address when servicing multi-layer connections.

- [Configure Distributed Tracing](https://docs.mulesoft.com/gateway/1.14/local-tracing-config) - Omni Gateway enables you to configure
  distributed tracing for your APIs.

Refer to the [Declarative Configuration Reference Guide](https://docs.mulesoft.com/gateway/1.14/local-configuration-reference-guide) for
information about configuring Omni Gateway via declarative configuration files.
