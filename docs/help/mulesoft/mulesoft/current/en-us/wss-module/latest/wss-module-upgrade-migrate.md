---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 320d9fee23deb3e3c2b80b7685c99370a1245832cb80c152727d72493705ce56
title: Upgrading and Migrating WSS Module to Version 2.3
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/wss-module/latest/wss-module-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/wss-module/latest/wss-module-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 476ff52cf83f7c64ce60ff5764441ccb8370fb1198169cb2aacb307f425ba5f0
description: MuleSoft Documentation Site
products:
  - WSS Module
release: "2.3"
latest: true
---
---
product: WSS Module
version: 2.3
is-latest-version: true
---

# Upgrading and Migrating WSS Module to Version 2.3

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Upgrade WSS Module to version 2.x.

## Supported Upgrade Paths

<table><colgroup><col> <col></colgroup><thead><tr><th>From Version</th><th>To Version</th></tr></thead><tbody><tr><td><div><div><p>2.2.x</p></div></div></td><td><div><div><p>2.3.x</p></div></div></td></tr></tbody></table>

## Changes in This Release

WSS Module 2.3 includes these changes.

- WSS Module 2.3.0 updates these libraries to address reported security vulnerabilities:

  - The Spring Framework libraries are updated to version 7.0.9.

  - The Spring Security library is updated to version 7.1.1.

  - The Spring LDAP library is updated to version 4.1.1.

  - The Apache WSS4J library is updated to version 2.4.4.

  - The Guava library is updated to version 33.8.0-jre.

## Upgrade Prerequisites

Before you perform the upgrade, you must create a backup of your files, data, and configurations in
case you must restore them.

## Upgrade Steps

Follow these steps to perform the upgrade:

1.  In Anypoint Studio, right-click the project and select **Manage Dependencies** > **Manage
    Modules**.

2.  Select `Web Service Security Module` and click **Update version**.

3.  Click **Apply and Close**.

4.  Verify that the WSS Module dependency version is `2.3.x` (for example, `2.3.0`) in the `pom.xml`
    file in the Mule project.

Alternatively, you can manually update the WSS Module dependency version in the `pom.xml` file in
the Mule project, or simply add the updated module to the project.

### Verify the Upgrade

After you upgrade the connector, follow these steps to verify the upgrade:

1.  In Studio, verify that there are no errors in the **Problems** or **Console** views.

2.  Verify that there are no problems in the project `pom.xml` file.

3.  Test the connection to verify that the operations work.

## Troubleshoot

If there are problems with caching the parameters and caching the metadata, try restarting Anypoint
Studio.

### Revert the Upgrade

If it’s necessary to revert to the previous version of WSS Module, change the WSS Module dependency
version `2.3.x` in the project’s `pom.xml` to the previous version.

You must update the project’s `pom.xml` in Anypoint Studio.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [WSS Module Reference](https://docs.mulesoft.com/wss-module/latest/wss-reference)

- [Salesforce Help](https://help.salesforce.com)
