---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6d2f8356c7cd58698500fe3a96aec40cc2215c84814ca1ea90df5d90fe2a571c
title: Enable Verbose Logging
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/latest/enable-verbose-logging.md
canonical_url: https://docs.mulesoft.com/mule-runtime/latest/enable-verbose-logging
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0f0170225668be34be1f890b725e40982001d3434e02fb9689ab3eb639044d69
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.13"
latest: true
---
---
product: Mule Runtime
version: 4.13
is-latest-version: true
---

# Enable Verbose Logging

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can enable verbose logging for different modules and connectors. Because of the high impact to
application performance, limit verbose logging to testing and troubleshooting operations.

## Configure Verbose Logging

To configure verbose logging, add an entry to your `log4j2.xml` file, indicating the package names
of the connectors or modules you want to log, and set the log level to `DEBUG`.

The following example shows how to find the package names for Anypoint Connector JMS (JMS Connector)
and configure verbose logging:

1.  In the **Package Explorer** view, open the JMS Connector package library.

2.  Inside the `.jar` file, locate all Mule-related packages.

    ![A package Explorer view listing various Java packages and libraries in a development environment](/mulesoft/current/en-us/mule-runtime/latest/_images/mruntime-verbose-log-package.png)

3.  Add an entry to your `log4j2.xml` file, indicating the package name and log level = `DEBUG`:

    ```xml
    <Loggers>
        ...
        <AsyncLogger name="org.mule.extensions.jms" level="DEBUG"/>
        ...
    </Loggers>
    ```

## Common Connector Package Names

The following table shows some common Anypoint Connectors and their package names so you don’t have
to search for them:

<table><colgroup><col> <col></colgroup><thead><tr><th>Connector Name</th><th>Package Names</th></tr></thead><tbody><tr><td><div><div><p>Anypoint Connector for HTTP</p></div></div></td><td><div><div><p><code>org.mule.service.http.impl.service.HttpMessageLogger</code></p></div></div></td></tr><tr><td><div><div><p>Anypoint Connector for Salesforce</p></div></div></td><td><div><div><p><code>org.mule.extension.salesforce</code></p></div></div></td></tr><tr><td><div><div><p>Anypoint Connector for FTP</p></div></div></td><td><div><div><p><code>org.mule.extension.ftp</code></p></div></div></td></tr><tr><td><div><div><p>Anypoint Connector for SFTP</p></div></div></td><td><div><div><ul><li><p><code>org.mule.extension.sftp</code></p></li><li><p><code>com.jcraft</code></p></li></ul></div></div></td></tr><tr><td><div><div><p>Anypoint Connector for FTPS</p></div></div></td><td><div><div><p><code>com.mulesoft.extension.ftps</code></p></div></div></td></tr><tr><td><div><div><p>Anypoint Connector for NetSuite</p></div></div></td><td><div><div><ul><li><p><code>httpclient.wire.header</code></p></li><li><p><code>httpclient.wire.content</code></p></li><li><p><code>httpclient.wire</code></p></li><li><p><code>org.apache.commons.httpclient</code></p></li><li><p><code>org.apache.http</code></p></li><li><p><code>org.mule.module.netsuite</code></p></li><li><p><code>com.netsuite.webservices</code></p></li><li><p><code>org.mule.service.http.impl.service.HttpMessageLogger</code></p></li><li><p><code>org.mule.module.netsuite.extension.internal.connection.provider.soap.JavaWSDispatcher</code></p></li></ul></div></div></td></tr><tr><td><div><div><p>Anypoint Connector for Amazon SQS</p></div></div></td><td><div><div><ul><li><p><code>org.mule.extension.sqs</code></p></li><li><p><code>org.apache.http</code></p></li></ul></div></div></td></tr><tr><td><div><div><p>Anypoint Connector for Microsoft Dynamics 365</p></div></div></td><td><div><div><ul><li><p><code>org.mule.service.http.impl.service.HttpMessageLogger</code></p></li><li><p><code>org.apache.http</code></p></li><li><p><code>org.mule.extension.microsoftdynamics365</code></p></li></ul></div></div></td></tr><tr><td><div><div><p>Anypoint Connector for MuleSoft SAP</p></div></div></td><td><div><div><p><code>org.mule.modules.sap</code></p></div></div></td></tr><tr><td><div><div><p>Anypoint Connector for Anypoint MQ</p></div></div></td><td><div><div><ul><li><p><code>com.mulesoft.extension.mq</code></p></li><li><p><code>com.mulesoft.mq</code></p></li></ul></div></div></td></tr><tr><td><div><div><p>Anypoint Connector for Database</p></div></div></td><td><div><div><p><code>org.mule.extension.db</code></p></div></div></td></tr><tr><td><div><div><p>Anypoint Connector for Microsoft SharePoint (version 3.x)</p></div></div></td><td><div><div><ul><li><p><code>org.apache.http.wire</code></p></li><li><p><code>org.apache.http</code></p></li></ul></div></div></td></tr></tbody></table>
