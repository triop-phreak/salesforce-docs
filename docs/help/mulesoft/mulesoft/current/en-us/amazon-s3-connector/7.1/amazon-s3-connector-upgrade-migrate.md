---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 83cb88eb6fd785b4f153181153ba28c31221a0ec3adf88dc9ab9375ab1101342
title: Upgrading and Migrating Amazon S3 Connector to Version 7.x
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/amazon-s3-connector/7.1/amazon-s3-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/amazon-s3-connector/7.1/amazon-s3-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 666ded8f3be74acfebb07d7e3a2b20e6b6bf25314b55ccc3ced8de57876ffb77
description: MuleSoft Documentation Site
products:
  - Amazon S3 Connector
release: "7.1"
latest: false
---
---
product: Amazon S3 Connector
version: 7.1
---

# Upgrading and Migrating Amazon S3 Connector to Version 7.x

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Upgrade Anypoint Connector for Amazon S3 (Amazon S3 Connector) to version 7.x.

## Supported Upgrade Paths

<table><colgroup><col> <col></colgroup><thead><tr><th>From Version</th><th>To Version</th></tr></thead><tbody><tr><td><p>6.x</p></td><td><p>7.x</p></td></tr></tbody></table>

## Changes in This Release

- The AWS SDK is now upgraded to version 2.31.16.

## Requirements

Ensure your system meets the following compatibility requirements before you perform the upgrade:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.1.1 and later</p></td></tr><tr><td><p>AWS SDK for Java</p></td><td><p>2.31.16</p></td></tr></tbody></table>

## Upgrade Prerequisites

Before you perform the upgrade, create a backup of your files, data, and configuration in case you
need to restore to the previous version.

## Upgrade Steps

Follow these steps to perform the upgrade to version 7.x:

1.  In Anypoint Studio, create a Mule project.

2.  In the **Mule Palette** view, click **Search in Exchange**.

3.  In **Add Dependencies to Project**, enter `amazon s3` in the search field.

4.  In **Available modules**, select **Amazon S3** and click **Add**.

5.  Click **Finish**.

6.  Verify that the Amazon S3 dependency version is 7.x in the `pom.xml` file in the Mule project.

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

If it is necessary to revert to the previous version of Amazon S3, change the `mule-amazon-s3`
dependency version in the project’s `pom.xml` file to the previous version.

You must update the project’s `pom.xml` file in Anypoint Studio.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
