---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8dd99a5302ce8752f96fcd23649e7dacffb279a79e1ecdeac7798fb7aa05e82d
title: Backend Server Response Time
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.6/tuning-backend-server.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.6/tuning-backend-server
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ea0010f35a564042a2a9bfc53ac49011e071050ad9adb9a498c4b48dd6d38695
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.6"
latest: false
---
---
product: Mule Runtime
version: 4.6
---

# Backend Server Response Time

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To troubleshoot performance issues, first determine whether flow performance is heavily constrained
by the latency of the remote hosts to which the flow connects.

Failure to acknowledge the performance overhead added to a flow by the underlying complexities of
the communication between the application and a remote host might mislead your optimization efforts
and result in negligible improvement.

Therefore, it is important that, before you begin any optimization in the Mule app, you first
characterize the backend servers' average latency and throughput to determine if this is what is
limiting your application’s scalability or performance.

Some of the factors to consider are:

- Average size of the payload exchanged between the app and the remote host

- Network latency because of the application and remote host physical location  
  Check if these are in the same network, same geographical region, same country, or the other side
  of the world.

- Remote host response time.

The throughput and response time of your application can improve if the remote host is located
within the same network boundaries as the application. However, if the remote host is outside of
your application’s local network, you may experience an increased latency which will be directly
proportional to the remote host response time, regardless of the payload size.

Other factors that affect application throughput include external dependencies, concurrency, flow
complexity, deployment characteristics, and machine configuration.
