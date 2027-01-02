---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8c750e1eec37397e12b9a02b6f002bf3a7ccd45151b3992343e7f59b6eaee3f9
title: Upgrading and Migrating Spring Module to Version 2.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/spring-module/2.0/spring-module-upgrade-migrate.md
canonical_url: https://docs.mulesoft.com/spring-module/2.0/spring-module-upgrade-migrate
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 02b5ec2383d9d712551a6b65216a951e80461a7d8e1ea6838a13825d599607cc
description: MuleSoft Documentation Site
products:
  - Spring Module
release: "2.0"
latest: false
---
---
product: Spring Module
version: 2.0
---

# Upgrading and Migrating Spring Module to Version 2.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Upgrade Spring Module to version 2.x.

## Supported Upgrade Paths

<table><colgroup><col> <col></colgroup><thead><tr><th>From Version</th><th>To Version</th></tr></thead><tbody><tr><td><div><div><p>1.x</p></div></div></td><td><div><div><p>2.x</p></div></div></td></tr></tbody></table>

## Changes in This Release

Spring Module 2.0 includes these changes.

- Spring Module (and its dependencies) are now compilable and compatible only with Java 17.

- To align with modern development practices and ensure continued compatibility with secure and
  supported libraries, Spring Module is upgraded from Spring 5.x to Spring 6.x.

- The structure of the `spring:security-manager` element is updated to resolve validation issues
  with the DSL. Previously, `delegate-security-providers` could be defined directly within
  `spring:security-manager`. Now, all `spring:delegate-security-provider` elements must be wrapped
  within a new `spring:delegate-security-providers` element.

  - Old structure (no longer supported):

    ```xml
    <spring:security-manager doc:name="Spring Security Manager">
       <spring:delegate-security-provider name="memory-provider" delegate-ref="authenticationManager" />
    </spring:security-manager>
    ```

  - New structure (required):

    ```xml
    <spring:security-manager doc:name="Spring Security Manager">
       <spring:delegate-security-providers>
         <spring:delegate-security-provider name="memory-provider" delegate-ref="authenticationManager" />
       </spring:delegate-security-providers>
    </spring:security-manager>
    ```

## Upgrade Prerequisites

Before you perform the upgrade, you must create a backup of your files, data, and configurations in
case you need to restore them.

## Upgrade Steps

Follow these steps to perform the upgrade:

1.  In Anypoint Studio, right-click the project and select **Manage Dependencies** > **Manage
    Modules**.

2.  Select `Spring Module - Mule 4` and click **Update version**.

3.  Click **Apply and Close**.

4.  Verify that the Spring Module dependency version is `2.0.0` in the `pom.xml` file in the Mule
    project.

Alternatively, you can manually update the Spring Module dependency version in the `pom.xml` file in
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

If it is necessary to revert to the previous version of Spring Module, change the Spring Module
dependency version `2.0.0` in the project’s `pom.xml` to the previous version.

You must update the project’s `pom.xml` in Anypoint Studio.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Spring Module Reference](https://docs.mulesoft.com/spring-module/2.0/spring-module-reference)

- [Salesforce Help](https://help.salesforce.com)
