---
product: Omni Gateway
version: 1.15
is-latest-version: true
---

# Troubleshooting Self-Managed Gateway with Debug Logs

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

When troubleshooting Omni Gateway, set the runtime log level to `debug` for more verbose runtime
logs.

This page explains how to configure debug runtime logs. To configure debug access logs, set the
`level` parameter in your [Message Logging policy](policies-included-message-logging) to `DEBUG`.

## Debug Logs Configuration Example

For both Connected Mode and Local Mode, configure debug runtime logs using the following YAML
configuration file:

```yaml
apiVersion: gateway.mulesoft.com/v1alpha1
kind: Configuration
metadata:
  name: logging-config
spec:
  logging:
    runtimeLogs:
      logLevel: debug
```

To configure debug runtime logs, use the previous YAML configuration file when prompted for your
configuration details in the following tutorials:

- [Configure External Logs in Connected Mode](conn-third-party-logs-config)

- [Configure External Logs in Local Mode](local-third-party-logs-config)

If you have already configured a logging configuration file, set `logging.runtimeLogs.logLevel` to
`debug` in you current file to enable debug runtime logs. This does not affect the log output
location or access logs.

## See Also

To view runtime log output, see:

- [Viewing Runtime Logs in Runtime Manager in Connected Mode](view-logs-in-runtime-manager)

- [Viewing Standard Output Logs](local-view-logs)

- [Known Issues](https://help.salesforce.com/s/issues)
