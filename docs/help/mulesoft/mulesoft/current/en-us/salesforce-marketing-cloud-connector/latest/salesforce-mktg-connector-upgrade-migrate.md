---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 43bf2624d5f6296a1a161ad222fa3158d5c5a0adef1be87294728e77475061bf
title: Upgrading and Migrating Salesforce Marketing Cloud Connector to 6.x
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/salesforce-marketing-cloud-connector/latest/salesforce-mktg-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/salesforce-marketing-cloud-connector/latest/salesforce-mktg-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5370ff9f8080efcbda090b9dd421597566ef851827f4c62144174ef0eda899b2
description: MuleSoft Documentation Site
products:
  - Salesforce Marketing Cloud Connector
release: "6.0"
latest: true
---
---
product: Salesforce Marketing Cloud Connector
version: 6.0
is-latest-version: true
---

# Upgrading and Migrating Salesforce Marketing Cloud Connector to 6.x

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Upgrade Anypoint Connector for Salesforce Marketing Cloud (Salesforce Marketing Cloud Connector)
from version 5.x to version 6.x.

## Supported Upgrade Paths

<table><colgroup><col> <col></colgroup><thead><tr><th>From Version</th><th>To Version</th></tr></thead><tbody><tr><td><div><div><p>5.x</p></div></div></td><td><div><div><p>6.x</p></div></div></td></tr></tbody></table>

## Changes in This Release

### 6.0

- Spring is no longer included with the connector. Applications that used Spring classes from this
  connector must provide Spring themselves.

- SOAP requests now use Mule SOAP engine 3.0.3 and Apache CXF 4.2.4.

- These libraries are upgraded to address reported security vulnerabilities:

  - The `gson` library is upgraded to version 2.15.0.

  - The `jackson-databind`, `jackson-core`, `jackson-dataformat-xml`, `jackson-datatype-jsr310`, and
    `jackson-module-jakarta-xmlbind-annotations` libraries are upgraded to version 2.23.0.

  - The `jetty-http`, `jetty-security`, `jetty-server`, and `jetty-util` libraries are upgraded to
    version 12.1.14.

  - The `commons-collections4` library is upgraded to version 4.6.0.

  - The `asm` library is upgraded to version 9.11.1.

  - The `jakarta.annotation-api` library is upgraded to version 3.0.0.

  - The `guava` library is upgraded to version 33.8.0-jre.

## Requirements

Ensure your system meets these compatibility requirements before you upgrade:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>Java</p></td><td><p>17</p></td></tr></tbody></table>

## Upgrade Prerequisites

Before you perform the upgrade, you must:

1.  Create a backup of your files, data, and configuration in case you must restore to the previous
    version.

2.  If your application uses Spring classes from this connector, add Spring to the application.
    Version 6.x doesn’t include Spring.

3.  Install Salesforce Marketing Cloud Connector 6.x.x.

## Upgrade Steps

Follow these steps to perform the upgrade from Salesforce Marketing Cloud Connector 5.x.x to
Salesforce Marketing Cloud Connector 6.x.x:

1.  In Anypoint Studio, create a Mule project.

2.  In the **Mule Palette** view, click **Search in Exchange**.

3.  In the **Add Dependencies to Project** window, enter `Salesforce Marketing Cloud` in the search
    field.

4.  In the **Available modules** section, select **Salesforce Marketing Cloud Connector** and click
    **Add**.

5.  Click **Finish**.

6.  Verify that the `mule-sfdc-marketing-cloud-connector` dependency version is `6.x.x` in the
    `pom.xml` file, where the first `x` is the minor release number and the second `x` is the patch
    release number.

Studio upgrades the connector automatically.

## Verify the Upgrade

After you install the latest version of the connector, follow these steps to verify the upgrade:

1.  In Studio, verify that there are no errors in the **Problems** or **Console** views.

2.  Check the project `pom.xml` file and verify that there are no problems.

3.  Test the connection and verify that the operations work.

## Troubleshooting

If there are problems with caching the parameters or caching the metadata, try restarting Studio.

## Revert the Upgrade

If it is necessary to revert to the previous version of Salesforce Marketing Cloud Connector, change
the `mule-sfdc-marketing-cloud-connector` dependency version `6.x.x` in the project’s `pom.xml` file
to the previous version.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
