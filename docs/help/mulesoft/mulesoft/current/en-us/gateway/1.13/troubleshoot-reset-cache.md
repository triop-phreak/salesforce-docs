---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 62b6c22753c8447cf7119b5409110c30826e8607e213205b7b347031ec7cfa2a
title: Resetting the Control Node Cache with the CLI
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.13/troubleshoot-reset-cache.md
canonical_url: https://docs.mulesoft.com/gateway/1.13/troubleshoot-reset-cache
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a48ed28f701f9360a0921296822e0198e38171a4dce58021e1caf1b1b17f042a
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

# Resetting the Control Node Cache with the CLI

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

If the control node cache becomes corrupted or you encounter other critical issues that affect the
integrity of the cache, use the `flexctl reset` CLI to erase the cache state.

Resetting the control node cache can’t be undone. Use `flexctl reset` only to recover from data
corruption or other critical cache issues.

Run `flexctl reset` on only one replica. Resetting the cache from a single replica is enough to
reset it for all replicas that share the storage. After the reset, you must restart all replicas.

The command deletes only the control node’s data from the configured shared storage. When the shared
storage is Redis, other keys in the same Redis instance, such as those used by policies, aren’t
deleted.

> [!NOTE] To run `flexctl reset` for Linux deployments, either add the user to the `flex` user group
> or run `flexctl reset` with the `sudo` command. To learn more, see
> [Troubleshooting Linux Permissions](https://docs.mulesoft.com/gateway/1.13/troubleshoot-linux-permissions).

## Run the CLI

1.  Run the following command:

    ```ssh
    flexctl reset
    ```

    To run the command in a container without entering it, run:

    ```ssh
    docker exec -it flex-gateway flexctl reset
    ```

2.  When prompted to confirm, type `yes`. Any other input cancels the operation.

    If the reset succeeds, the CLI returns the following message:

    Storage was reset successfully. You can restart flex now!

3.  Restart all Omni Gateway replicas, not only the replica where you ran the command.

## Change the Admin API Address

By default, `flexctl reset` connects to the gateway’s Admin API through the Unix socket
`/var/tmp/mulesoft/flex-gateway/flex-agent-status-api.sock`. To use a different Admin API address,
use the `--flex-admin-api-url` flag:

```ssh
flexctl reset --flex-admin-api-url <ADMIN_API_URL>
```

## See Also

- [Troubleshooting with the CLI](https://docs.mulesoft.com/gateway/1.13/troubleshoot-admin-api)

- [Known Issues](https://help.salesforce.com/s/issues)
