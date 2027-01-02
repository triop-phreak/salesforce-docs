---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3e4f04e2a6c885465bffb6105f5e2533af7de215597a0ed2eb946ed82744f2d7
title: Upgrading and Migrating Salesforce Composite Connector to Version 3.x
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/salesforce-composite-connector/latest/salesforce-composite-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/salesforce-composite-connector/latest/salesforce-composite-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7fedde174bd7ccd8a04f6a220971d7cec09f36795da829bc68dec8dac69fa2fa
description: MuleSoft Documentation Site
products:
  - Salesforce Composite Connector
release: "3.2"
latest: true
---
---
product: Salesforce Composite Connector
version: 3.2
is-latest-version: true
---

# Upgrading and Migrating Salesforce Composite Connector to Version 3.x

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Upgrade Anypoint Connector for Salesforce Composite (Salesforce Composite Connector) to version 3.x.

## Supported Upgrade Paths

<table><colgroup><col> <col></colgroup><thead><tr><th>From Version</th><th>To Version</th></tr></thead><tbody><tr><td><p>2.x</p></td><td><p>3.x</p></td></tr></tbody></table>

## Changes in This Release

- This connector is now compatible with Java 17 only.

- The connector now supports the new **OAuth Client Credentials** connection type.

## Requirements

Ensure your system meets the following compatibility requirements before you perform the upgrade:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>Java</p></td><td><p>17</p></td></tr></tbody></table>

## Upgrade Prerequisites

Before you perform the upgrade, create a backup of your files, data, and configuration in case you
need to restore to the previous version.

## Upgrade Steps

Follow these steps to perform the upgrade to version 3.x:

1.  In Anypoint Studio, create a Mule project.

2.  In the **Mule Palette** view, click **Search in Exchange**.

3.  In **Add Dependencies to Project**, enter `salesforce composite` in the search field.

4.  In **Available modules**, select **Salesforce Composite** and click **Add**.

5.  Click **Finish**.

6.  Verify that the Salesforce Composite dependency version is `3.x` in the project’s `pom.xml`
    file.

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

If it is necessary to revert to the previous version of Salesforce Composite, change the
`mule-salesforce-composite` dependency version in the project’s `pom.xml` file to the previous
version.

You must update the project’s `pom.xml` file in Anypoint Studio.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
