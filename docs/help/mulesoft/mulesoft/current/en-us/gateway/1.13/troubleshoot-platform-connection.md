---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1086786ac259c388a6aa113bdff6e6f52ec298c0ca6deb61695bd12b80c9fb62
title: Troubleshooting Platform Connections
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.13/troubleshoot-platform-connection.md
canonical_url: https://docs.mulesoft.com/gateway/1.13/troubleshoot-platform-connection
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 16e34699b5a7674de9ae4dc9723e5a72b751ed07e573db0ff8d4fbda19e77a63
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

# Troubleshooting Platform Connections

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

When configuring Omni Gateway, it is possible for the Omni Replica’s `registration.yaml` to be
absent or for the replica to lose its connection to Anypoint Platform.

To troubleshoot whether a registration file is present and whether Omni Gateway can make platform
connections, use the following command:

```ssh
flexctl check connections
```

The `flexctl check connections` command first ensures that a `registration.yaml` file is present.
Then it checks whether the replica can connect to the URLs defined in the registration file. If the
`flexctl check connections` command is successful, it returns the following `info` message:

$ flexctl check connections \[flexctl\]\[info\] Connection to platform endpoints successful.

## No Registration File Found

If the `registration.yaml` file isn’t found, Omni Gateway returns the following error message:

$ flexctl check connections Error: no registration config

To troubleshoot an absent registration file, check your Omni Replica configuration folder. To learn
more about registering an Omni Gateway, see following section for your relevant mode:

- [Registering and Running Omni Gateway in Connected Mode](https://docs.mulesoft.com/gateway/1.13/conn-reg-run)

- [Registering and Running Omni Gateway in Local Mode](https://docs.mulesoft.com/gateway/1.13/local-reg-run)

## Failed Connection

There are multiple reasons why Omni Gateway might experience connection issues, such as an error in
the gateway’s environment or a network issue. How you troubleshoot your error depends on the error
returned.

If Omni Gateway can’t connect to a specific URL, it returns an error message that includes the
unreachable URL and the error message returned from the connection attempt. The following error
message is an example of an error returned due to no internet connection:

$ flexctl check connections Error: failed connecting to https://anypoint.mulesoft.com/: dial tcp
52.22.227.22:443: connect: network is unreachable

## See Also

- [Troubleshooting Registration Issues](https://docs.mulesoft.com/gateway/1.13/troubleshoot-reg)

- [Troubleshooting Request Connection](https://docs.mulesoft.com/gateway/1.13/troubleshoot-requests)

- [Known Issues](https://help.salesforce.com/s/issues)
