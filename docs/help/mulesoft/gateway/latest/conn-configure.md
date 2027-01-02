---
product: Omni Gateway
version: 1.15
is-latest-version: true
---

# Configuring Omni Gateway in Connected Mode

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

- [Configure Replicas](conn-rep-run) - Omni Gateway enables you to create replicas, which are
  instances of Omni Gateway. By default, Omni Gateway runs as a single replica. Running multiple
  replicas enables scaling, load balancing, and high availability.

- [Configure TLS Context](conn-tls-config) - Omni Gateway enables you to configure a TLS context to
  support regular TLS and mTLS in both inbound and outbound directions.

- [Configure Shared Storage](conn-shared-storage-config) - Omni Gateway enables you to configure
  shared storage for distributed caching and rate limiting policies.

- [Configure a Forward Proxy](conn-forward-proxy) - Omni Gateway enables you to configure a forward
  proxy to route external HTTP connections through a proxy connection.

- [Configure with the API Manager API Tool](conn-manage-public-api) - Omni Gateway enables you to
  configure and manage Omni Gateway via the API Manager API tool, a command-line tool used to
  communicate with API Manager.

- [Configure a Liveness Check](conn-readiness-liveness) - Omni Gateway enables you to run a liveness
  check command to test gateway health. Additionally, Omni Gateways deployed on Kubernetes include a
  liveness probe to automatically restart pods after a specified number of failed checks.

- [Configure PROXY Protocol](conn-proxy-protocol) - Omni Gateway supports PROXY protocol to perserve
  client IP address when servicing multi-layer connections.

- [Automate Omni Gateway with a Jenkins Pipeline using Anypoint CLI](conn-jenkins-cli) - Omni
  Gateway enables you to build a Jenkins Pipeline by using Anypoint CLI to automate workflows.

- [Automate Omni Gateway with a Jenkins Pipeline using the API Manager API](conn-jenkins-api) - Omni
  Gateway enables you to build a Jenkins Pipeline by using the API Manager API to automate
  workflows.

- [Configure Distributed Tracing](conn-tracing-config) - Omni Gateway enables you to configure
  distributed tracing for your APIs.
