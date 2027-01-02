---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ecac2b385bbefc452722cc40fbc53cfa4e54911bbb11e5cd4153e67e10451925
title: Upgrading and Migrating NetSuite Connector to 13.x
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/netsuite-connector/latest/netsuite-connector-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/netsuite-connector/latest/netsuite-connector-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 15b04f148ed59498bd10d9c93e273385631af6576b7b18204b51e34ccfb59f50
description: MuleSoft Documentation Site
products:
  - NetSuite Connector
release: "13.0"
latest: true
---
---
product: NetSuite Connector
version: 13.0
is-latest-version: true
---

# Upgrading and Migrating NetSuite Connector to 13.x

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Upgrade Anypoint Connector for NetSuite (NetSuite Connector) from version 12.x to version 13.x.

## Supported Upgrade Paths

<table><colgroup><col> <col></colgroup><thead><tr><th>From Version</th><th>To Version</th></tr></thead><tbody><tr><td><div><div><p>12.x</p></div></div></td><td><div><div><p>13.x</p></div></div></td></tr></tbody></table>

## Changes

### 13.0

- Spring is no longer packaged in `mule-soap-engine`. The engine uses a Spring bus only when Spring
  is already visible to the application. Otherwise it uses the non-Spring CXF bus, which does not
  read a classpath `cxf.xml` file. NetSuite Connector does not call Spring or CXF. **Token-Based
  Authentication** and the connector HTTP client are unchanged.

- If your application uses a custom `cxf.xml` file, re-test it after you upgrade. See
  [Custom cxf.xml settings aren’t applied](https://docs.mulesoft.com/netsuite-connector/latest/netsuite-troubleshooting#cxf-xml-not-applied).

- These libraries are upgraded to address reported security vulnerabilities:

  - The Apache CXF library is upgraded to 4.2.4.

  - The `guava` library is upgraded to version 33.8.0-jre.

  - The `commons-collections4` library is upgraded to version 4.6.0.

  - The `jackson-databind` and `jackson-dataformat-xml` libraries are upgraded to version 2.23.0.

  - The `gson` library is upgraded to version 2.15.0.

## Requirements

Ensure your system meets the following compatibility requirements before you perform the upgrade:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>Java</p></td><td><p>17</p></td></tr></tbody></table>

## Upgrade Prerequisites

Before you perform the upgrade, you must:

1.  Create a backup of your files, data, and configuration in case you need to restore to the
    previous version.

2.  Ensure that your environment meets the version 13.x requirements, including Java 17 and Mule
    runtime 4.9.0 or later.

3.  If your application uses a custom `cxf.xml` file, plan to re-test that file after the upgrade.

## Upgrade Steps

Follow these steps to perform the upgrade from NetSuite Connector 12.x to NetSuite Connector 13.x:

1.  In Anypoint Studio, create a Mule project.

2.  In the Mule Palette view, click **Search in Exchange**.

3.  In the **Add Dependencies to Project** window, enter `netsuite` in the search field.

4.  In the **Available modules** section, select **NetSuite Connector** and click **Add**.

5.  Click **Finish**.

6.  Verify that the `mule-netsuite-connector` dependency version is `13.x.x` in the `pom.xml` file,
    where `x.x` is the minor release and patch version number. For example, if you are upgrading to
    version 13.0, the dependency version in the `pom.xml` file should be `13.0.0`.

Studio upgrades the connector automatically.

## Verify the Upgrade

After you install the latest version of the connector, follow these steps to verify the upgrade:

1.  In Studio, verify that there are no errors in the **Problems** or **Console** views.

2.  Check the project `pom.xml` file and verify that there are no problems.

3.  Test the connection and verify that the operations work.

4.  If your application uses a custom `cxf.xml` file, confirm whether the HTTP settings, timeouts,
    interceptors, or WS-Security in that file still apply. See
    [Custom cxf.xml settings aren’t applied](https://docs.mulesoft.com/netsuite-connector/latest/netsuite-troubleshooting#cxf-xml-not-applied).

## Troubleshooting

If custom `cxf.xml` settings no longer apply after the upgrade, re-test the integration. NetSuite
Connector does not include Spring, and adding Spring is not a documented fix for this connector.

If there are problems with caching the parameters and caching the metadata, try restarting Studio.

## Revert the Upgrade

If it is necessary to revert to the previous version of NetSuite Connector, change the
`mule-netsuite-connector` dependency version in the project’s `pom.xml` file to the previous
version.

You must update the project’s `pom.xml` file in Anypoint Studio.

## See Also

- [NetSuite Connector Reference](https://docs.mulesoft.com/netsuite-connector/latest/netsuite-reference)

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Help](https://help.salesforce.com)
