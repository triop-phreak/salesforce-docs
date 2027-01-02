---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1bc1e7b6d378ad4f26b0796ed71678455e99e9f8ed6666f879ddfab70d5263ba
title: Upgrading and Migrating FTP Connector to Version 2.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/ftp-connector/2.0/ftp-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/ftp-connector/2.0/ftp-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d11216ad3fd9a0a0d6969eadb9ca9dbc0b2d6a92e3a1f57392bd50519b8e5c5b
description: MuleSoft Documentation Site
products:
  - FTP Connector
release: "2.0"
latest: false
---
---
product: FTP Connector
version: 2.0
---

# Upgrading and Migrating FTP Connector to Version 2.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Upgrade Anypoint Connector for FTP (FTP Connector) to version 2.x.

## Supported Upgrade Paths

<table><colgroup><col> <col></colgroup><thead><tr><th>From Version</th><th>To Version</th></tr></thead><tbody><tr><td><div><div><p>1.8.x</p></div></div></td><td><div><div><p>2.0.x</p></div></div></td></tr></tbody></table>

## Changes in This Release

This release contains the following changes:

- The `mule-file-commons` module dependency is removed to make FTP Connector a standalone connector.

- The **List** operation now returns the file path instead of the file content.

- The **List** operation no longer includes the **Time Between Size Check** and **Time Between Size
  Check Unit** fields because the file content is no longer read.

## Requirements

Ensure that you meet these requirements before you perform the upgrade:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.3.0 and later</p></td></tr></tbody></table>

## Upgrade Prerequisites

Before you perform the upgrade, create a backup of your files, data, and configuration in case you
need to restore to the previous version.

## Upgrade Steps

Follow these steps to perform the upgrade:

1.  In Anypoint Studio, create a Mule project.

2.  In **Mule Palette**, click **Search in Exchange**.

3.  In **Add Dependencies to Project**, enter `ftp` in the search field.

4.  In **Available modules**, select **FTP** and click **Add**.

5.  Click **Finish**.

6.  Verify that the FTP Connector dependency version is 2.0 in the `pom.xml` file in the Mule
    project.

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

If it is necessary to revert to the previous version of FTP Connector, change the
`mule-ftp-connector` dependency version in the project’s `pom.xml` file to the previous version.

You must update the project’s `pom.xml` file in Anypoint Studio.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
