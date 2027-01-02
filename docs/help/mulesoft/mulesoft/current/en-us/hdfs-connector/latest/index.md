---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9aaca8c3dc2048db66ad8ece202dff24e0920c9a368ffde5194de90c8381f803
title: Hadoop (HDFS) Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/hdfs-connector/latest/index.md
canonical_url: https://docs.mulesoft.com/hdfs-connector/latest/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1395fbd730fc1b9c8e9c4375b7eacb3fa01ec73c6c92b4f1ca6740ca91ff8ba2
description: MuleSoft Documentation Site
products:
  - Hadoop (HDFS) Connector
release: "6.0"
latest: true
---
---
product: Hadoop (HDFS) Connector
version: 6.0
is-latest-version: true
---

# Hadoop (HDFS) Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Hadoop (HDFS) Connector Version 6.0

Anypoint Connector for Hadoop (HDFS) works as a bidirectional gateway between Mule applications and
Apache Hadoop Distributed File System (HDFS). You can use the Hadoop (HDFS) Connector to poll the
content of a file at a configurable rate or interval, or to manipulate data in an HDFS server.

For information about compatibility and fixed issues, see
[Hadoop (HDFS) Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/hdfs-connector-release-notes-mule-4)

## Before You Begin

To use this connector, you must be familiar with:

- Anypoint Connectors

- Mule runtime engine (Mule)

- Elements in a Mule flow

- Global elements

- How to create a Mule app using Anypoint Studio

Before creating an app, you must have:

- Access to the Hadoop (HDFS) target resource and Anypoint Platform

- Anypoint Studio version 7.0 or later

- A running instance of Hadoop Distributed File System (HDFS)

## Connection Authentication Types

Hadoop (HDFS) Connector supports the following connection authentication types:

- Kerberos  
  This connection type uses the Kerberos principal as the username. The keytab path you specify
  obtains a ticket-granting ticket (TGT) from the authorization server.

- Simple  
  This connection type passes the name of the node that contains the file system you want to connect
  to as the default name key.

## Next Step

After you complete the prerequisites and experiment with templates and examples, you are ready to
create an app with [Anypoint Studio](https://docs.mulesoft.com/hdfs-connector/latest/hdfs-connector-studio).

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Hadoop (HDFS) Connector on Exchange](https://www.mulesoft.com/exchange/?search=hdfs&type=connector)

- [Salesforce Help](https://help.salesforce.com)
