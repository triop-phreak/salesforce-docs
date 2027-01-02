---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a2cf7a140bb40122e7b51860865ede4cddd523fcc5d5912f4fe8bec5d7ff656a
title: Upgrading and Migrating Web Service Consumer Connector to Version 3.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/web-service-consumer-connector/latest/web-service-consumer-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/web-service-consumer-connector/latest/web-service-consumer-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bb7c2266276ca4364a829ef4738990fab9184f6ce3a43763f92dc40027b99dc4
description: MuleSoft Documentation Site
products:
  - Web Service Consumer Connector
release: "3.0"
latest: true
---
---
product: Web Service Consumer Connector
version: 3.0
is-latest-version: true
---

# Upgrading and Migrating Web Service Consumer Connector to Version 3.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Upgrade Anypoint Connector for Web Service Consumer (Web Service Consumer Connector) from version
2.x to version 3.x.

## Supported Upgrade Paths

<table><colgroup><col> <col></colgroup><thead><tr><th>From Version</th><th>To Version</th></tr></thead><tbody><tr><td><div><div><p>2.x</p></div></div></td><td><div><div><p>3.x</p></div></div></td></tr></tbody></table>

## Changes in This Release

- The **Signature digest algorithm** field now defaults to `SHA256`, instead of `SHA1`. The
  **Encryption Digest Algorithm** field now defaults to `SHA256`, instead of `SHA1`. You can still
  set `SHA1`. Applications that sign or encrypt with the previous SHA-1 default must set the digest
  algorithm to `SHA1`. For more information, see
  [WSS Sign Configuration Adapter](https://docs.mulesoft.com/web-service-consumer-connector/latest/web-service-consumer-reference#WssSignConfigurationAdapter) and
  [WSS Encryption Algorithms Configuration](https://docs.mulesoft.com/web-service-consumer-connector/latest/web-service-consumer-reference#wss-encryption-algorithms-configuration).

- On a custom HTTP transport, a request-response **Consume** that receives a non-empty HTTP error
  body containing a SOAP fault now raises `WSC:SOAP_FAULT`, instead of `WSC:CANNOT_DISPATCH`. Update
  error handlers that catch only `WSC:CANNOT_DISPATCH` for those faults. One-way operations and WSDL
  or schema requests that receive an HTTP error raise `WSC:CANNOT_DISPATCH`. For more information,
  see [Read SOAP Fault Details](https://docs.mulesoft.com/web-service-consumer-connector/latest/web-service-consumer-troubleshooting#read-soap-fault-details).

- These libraries are upgraded to address reported security vulnerabilities:

  - The ASM library is upgraded to version 9.11.1.

  - The Apache Commons Collections library is upgraded to version 4.6.0.

- The `mule-soap-engine` library is upgraded to version 3.0.3. The connector doesn’t declare Spring
  or Apache CXF directly. SOAP clients use a CXF bus when Spring isn’t on the application classpath.
  If you upgrade from a 2.x version that put Spring libraries on the application classpath and your
  application used those libraries, add Spring to the application.

## Requirements

Ensure your system meets these compatibility requirements before you perform the upgrade:

<table><colgroup><col> <col></colgroup><thead><tr><th>Application/Service</th><th>Version</th></tr></thead><tbody><tr><td><p>Mule runtime</p></td><td><p>4.9.0 and later</p></td></tr><tr><td><p>Java</p></td><td><p>17</p></td></tr></tbody></table>

## Upgrade Prerequisites

Before you perform the upgrade, you must create a backup of your files, data, and configurations in
case you need to restore them.

## Upgrade Steps

Follow these steps to perform the upgrade:

1.  In Anypoint Studio, right-click the project and select **Manage Dependencies** > **Manage
    Modules**.

2.  Select `Web Service Consumer Connector - Mule 4` and click **Update version**.

3.  Click **Apply and Close**.

4.  Verify that the Web Service Consumer Connector dependency version is `3.0.0` in the `pom.xml`
    file in the Mule project.

Alternatively, you can manually update the Web Service Consumer Connector dependency version in the
`pom.xml` file in the Mule project, or simply add the updated connector to the project.

## Verify the Upgrade

After you upgrade the connector, follow these steps to verify the upgrade:

1.  In Studio, verify that there are no errors in the **Problems** or **Console** views.

2.  Verify that there are no problems in the project `pom.xml` file.

3.  Test the connection to verify that the operations work.

## Troubleshoot

If there are problems with caching the parameters and caching the metadata, try restarting Anypoint
Studio.

## Revert the Upgrade

If you need to revert to the previous version of Web Service Consumer Connector, change the
`mule-wsc-connector` dependency version in the project’s `pom.xml` file to the previous version.

You must update the project’s `pom.xml` file in Anypoint Studio.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Web Service Consumer Connector Reference](https://docs.mulesoft.com/web-service-consumer-connector/latest/web-service-consumer-reference)

- [Salesforce Help](https://help.salesforce.com)
