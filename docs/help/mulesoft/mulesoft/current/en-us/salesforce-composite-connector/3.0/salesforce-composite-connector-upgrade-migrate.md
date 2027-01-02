---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8d9186c9bbe1c1e632b8f67b16ad7e99f63f084e94b0112e0567aad56cf3c006
title: Upgrading and Migrating Salesforce Composite Connector to Version 3.x
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/salesforce-composite-connector/3.0/salesforce-composite-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/salesforce-composite-connector/3.0/salesforce-composite-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 470c51f68f5e12f17818108e8cf014d950915165afe37d407374d379ec05d562
description: MuleSoft Documentation Site
products:
  - Salesforce Composite Connector
release: "3.0"
latest: false
---
---
product: Salesforce Composite Connector
version: 3.0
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
