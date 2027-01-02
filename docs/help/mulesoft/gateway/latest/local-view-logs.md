---
product: Omni Gateway
version: 1.15
is-latest-version: true
---

# Viewing Standard Output Logs

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Omni Gateway maintains standard output logs for individual replicas. Use the standard output logs
for quick logging checks when additional logging output is not needed, such as ensuring when an
external service is running or API requests are reaching Omni Gateway.

You do not need to configure log output to view standard output logs. However, if you want access
logs to appear in standard output logs, you must apply a Message Logging policy to the APIs you want
to monitor. To apply a Message Logging policy, see
[Configuring Access logs](local-third-party-logs-config#configure-access-logs).

You can also configure additional Fluent Bit to enable custom logging outputs and customize the log
level info. To configure additional logging, see
[Configuring External Logs for Omni Gateway in Local Mode](local-third-party-logs-config).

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
