---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3bdeaf2df0f25ddb1edc71a6c9e4b196daaff49104f8bf0aa134c6ca7bf3c730
title: Distributed File Polling
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.3/distributed-file-polling.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.3/distributed-file-polling
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 074baf8e23426696ae45368d885407675915779758628f307226ecbea0524cb6
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.3"
latest: false
---
---
product: Mule Runtime
version: 4.3
keywords: file polling, cluster
---

# Distributed File Polling

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

**_Enterprise Edition_**

Some connectors, such as the File connector or FTP connector, poll directories and read certain
files as they are created in the directories polled. These files can reside on a remote file system,
including file systems of nodes belonging to a Mule High Availability (HA) Cluster.

In Mule 4, distributed file polling makes it possible to poll files in all cluster nodes. Enabled by
default, this feature is used by the following connectors:

- [File Connector](https://docs.mulesoft.com/file-connector/latest/)

- [FTP Connector](https://docs.mulesoft.com/ftp-connector/latest/)

- [SFTP Connector](https://docs.mulesoft.com/sftp-connector/latest/)

You can configure connectors to only poll from the primary node, `@PrimaryNodeOnly`, which ignores
the default setting set by the Mule runtime engine. This feature is only available in Mule 4.x

## See Also

- [Creating and Managing a Cluster Manually](https://docs.mulesoft.com/on-premises/latest/creating-and-managing-a-cluster-manually)

- [Mule High Availability (HA) Cluster](https://docs.mulesoft.com/on-premises/latest/mule-high-availability-ha-clusters)

- [Migrating File Connector](https://docs.mulesoft.com/mule-runtime/4.3/migration-connectors-file)

- [Migrating FTP and SFTP Connectors](https://docs.mulesoft.com/mule-runtime/4.3/migration-connectors-ftp-sftp)
