---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3bf0d0e0ae3cf3e30fce0c3ea7c2ac1cd3980af2d47241df3f8ee1d37b0a4f18
title: Troubleshooting NFS Errors
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/private-cloud/4.0/troubleshoot-nfs.md
canonical_url: https://docs.mulesoft.com/private-cloud/4.0/troubleshoot-nfs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f0bd2369d077dc9da44153aeb7a7a36a82c40363dac33812bd2c4dcb91f3f278
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "4.0"
latest: false
---
---
product: Anypoint Platform Private Cloud Edition
version: 4.0
---

# Troubleshooting NFS Errors

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

> [!IMPORTANT] Setting up and configuring an NFS server should be performed by your infrastructure
> team. If you experience problems with any of the following instructions, contact your
> infrastructure team for assistance.

You must have a connection from each node to NFS.

## “Server Not Responding”

Use a tool such as ping, traceroute, or tracepath to verify that the client and server machines can
communicate with each other. If communication fails between the client and server machines, examine
the network interface card (NIC) settings using either `ifconfig` or `ethtool` to verify the IP
settings.

## “Access Denied” or "Permission Denied"

Check the export permissions for the NFS file system. You can do this from the client or from the
server.

From the client:

`showmount -e server_name`

From the server:

`exportfs -a`

## "rpc mount export: RPC: Timed out"

The error message `Unable to access file system at [NFS SERVER]: rpc mount export: RPC: Timed out`
is caused by a DNS name resolution issue. NFS (RPC) needs reverse name resolution. If the NFS server
or client cannot resolve their name, this error occurs. Check the DNS configuration and the
`/etc/hosts` configuration.

## Mounting the NFS Server Fails

If the mount fails, you are probably missing some NFS-required libraries. If this happens, install
them by running:  
`yum install nfs-utils nfs-utils-lib`

### "mount failed: Not Permitted"

The error message `mount failed: exit status 32. Mounting command …​ not permitted` might occur when
trying to mount using the `noresvport` option because the ports might be limited. If this happens,
remove the `noresvport` option and add the `insecure` flag to the mount command.

## See Also

- [Verify NFS Server Communication](https://docs.mulesoft.com/private-cloud/4.0/verify-nfs)

- [Known Issues](https://help.salesforce.com/s/issues)
