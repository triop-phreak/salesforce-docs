---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a3b4b00a1b70efd7e973835a13cde3e1701c8240274eb03a4b7739aa689d1497
title: Upgrading and Migrating Amazon Kinesis Data Streams Connector to Version 2.x
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-kinesis-connector/latest/amazon-kinesis-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/amazon-kinesis-connector/latest/amazon-kinesis-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 318fae578deb969a7777c2433381d60b7fb31a2b5475810c55b473a3b0bc8839
description: MuleSoft Documentation Site
products:
  - Amazon Kinesis Connector
release: "2.1"
latest: true
---
---
product: Amazon Kinesis Connector
version: 2.1
is-latest-version: true
---

# Upgrading and Migrating Amazon Kinesis Data Streams Connector to Version 2.x

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Upgrade Anypoint Connector for Amazon Kinesis Data Streams (Amazon Kinesis Data Streams Connector)
to version 2.x.

## Supported Upgrade Paths

<table><colgroup><col> <col></colgroup><thead><tr><th>From Version</th><th>To Version</th></tr></thead><tbody><tr><td><p>1.x</p></td><td><p>2.x</p></td></tr></tbody></table>

## Changes in 2.0

- The `kinesis-client` library is upgraded to version 3.2.0.

- The `kinesis-producer` library is upgraded to version 1.0.6.

- The `aws-sts` library is upgraded to version 2.38.3.

- The `aws-sdk` library is upgraded to version 2.38.3.

- The `netty-codec-http` library is upgraded to version 4.2.7.Final.

- The `netty-codec-http2` library is upgraded to version 4.2.7.Final.

- The `netty-codec` library is upgraded to version 4.2.7.Final.

- The `kafka-clients` library is upgraded to version 4.1.0.

- The `protobuf-java` library is upgraded to version 4.33.0.

- The `commons-lang3` library is upgraded to version 3.19.0.

## Requirements

Ensure your system meets the following compatibility requirements before you perform the upgrade:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 and later</p></td></tr><tr><td><p>OpenJDK</p></td><td><p>8, 11, and 17</p></td></tr><tr><td><p>Amazon-Kinesis-Client</p></td><td><p>3.2.0</p></td></tr><tr><td><p>Amazon-Kinesis-Producer</p></td><td><p>1.0.6</p></td></tr></tbody></table>

## Upgrade Prerequisites

Before you perform the upgrade, create a backup of your files, data, and configuration in case you
need to restore to the previous version.

## Upgrade Steps

Follow these steps to perform the upgrade to version 2.x:

1.  In Anypoint Studio, create a Mule project.

2.  In the **Mule Palette** view, click **Search in Exchange**.

3.  In **Add Dependencies to Project**, enter `amazon kinesis data streams` in the search field.

4.  In **Available modules**, select **Amazon Kinesis Data Streams** and click **Add**.

5.  Click **Finish**.

6.  Verify that the Amazon Kinesis Data Streams dependency version is 2.x in the `pom.xml` file in
    the Mule project.

Studio upgrades the connector automatically.

## Post-Upgrade Steps

After you install the latest version of the connector, verify that your error handling is updated to
work with the minor changes in error codes in this version of the connector.

## Verify the Upgrade

After you install the latest version of the connector, follow these steps to verify the upgrade:

1.  In Studio, verify that there are no errors in the **Problems** or **Console** views.

2.  Verify that there are no problems in the project `pom.xml` file.

3.  Test the connection to verify that the operations work.

## Revert the Upgrade

If it is necessary to revert to the previous version of Amazon Kinesis Data Streams, change the
`mule-amazon-kinesis` dependency version in the project’s `pom.xml` file to the previous version.

You must update the project’s `pom.xml` file in Anypoint Studio.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
