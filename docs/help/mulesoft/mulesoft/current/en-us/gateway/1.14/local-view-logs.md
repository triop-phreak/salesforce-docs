---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ff72de995ed335e7bb1d30e02f4e4425cd5cd3c2b540b2201fe419baea7e63d5
title: Viewing Standard Output Logs
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.14/local-view-logs.md
canonical_url: https://docs.mulesoft.com/gateway/1.14/local-view-logs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 81d8ea91b863fb21f5696c6a78f3a4ee14e094242bff8de7d61c048db34b74fa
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

# Viewing Standard Output Logs

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Omni Gateway maintains standard output logs for individual replicas. Use the standard output logs
for quick logging checks when additional logging output is not needed, such as ensuring when an
external service is running or API requests are reaching Omni Gateway.

You do not need to configure log output to view standard output logs. However, if you want access
logs to appear in standard output logs, you must apply a Message Logging policy to the APIs you want
to monitor. To apply a Message Logging policy, see
[Configuring Access logs](https://docs.mulesoft.com/gateway/1.14/local-third-party-logs-config#configure-access-logs).

You can also configure additional Fluent Bit to enable custom logging outputs and customize the log
level info. To configure additional logging, see
[Configuring External Logs for Omni Gateway in Local Mode](https://docs.mulesoft.com/gateway/1.14/local-third-party-logs-config).

To view additional log outputs, find the appropriate method to view them. The following commands
display only the standard output logs.

## View Logs

To view the standard output logs of your replica, run one of the following commands:

For Linux:

```ssh
journalctl -u flex-gateway*
```

For Docker:

```ssh
docker logs -f <container-id>
```

For Kubernetes:

```ssh
kubectl logs -f <pod-name>
```

## See Also

- [Fluent Bit documentation](https://docs.fluentbit.io/manual)
