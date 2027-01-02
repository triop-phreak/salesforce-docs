---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 364df52828149e5595a3b24ba2f83963503aeebcc9425fe48b9d6d5ed34f510e
title: Troubleshooting Linux Services
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/troubleshoot-linux-services.md
canonical_url: https://docs.mulesoft.com/gateway/latest/troubleshoot-linux-services
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d266e3c24f2c25486fbabaf95dfae893a36aebd51a91b7eb1de30cb7371dd116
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

# Troubleshooting Linux Services

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The following topics provide possible causes for service issues and describe how to troubleshoot:

- [Omni Gateway Service Failed to Run](#flex-gateway-service-failed-to-run)

- [Other Services Failed to Run](#other-services-failed-to-run)

## Omni Gateway Service Failed to Run

The `flex-gateway.service` status displays `failed` after running the
`systemctl list-units flex-gateway*` command.

### Diagnose

To diagnose the service failure, run the following command:

```ssh
journalctl -u flex-gateway
```

#### Error 1: “Panic: could not read platform configuration”

If the output of the `journalctl` command includes this line:

```ssh
flex-agent[3253]: panic: could not read platform configuration: open : no such file or directory
```

The problem can be resolved by running `chmod` on the files created during registration.

## Other Services Failed to Run

If your error does not appear, attempt to restart Omni Gateway:

```ssh
sudo ldconfig
sudo systemctl restart flex-gateway
```

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)
