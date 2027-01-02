---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6b1c929ae29ce6f5abb1a11e333e453c34108bddfb838c7441a8cddc6854b135
title: Troubleshooting Salesforce Marketing Cloud Connector 5.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/salesforce-marketing-cloud-connector/5.0/salesforce-mktg-connector-troubleshooting.md
canonical_url: https://docs.mulesoft.com/salesforce-marketing-cloud-connector/5.0/salesforce-mktg-connector-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 041c51fc9998c1efc7f30030cf864b1069c05bc03e0c1f3f3f5cb15be91913e7
description: MuleSoft Documentation Site
products:
  - Salesforce Marketing Cloud Connector
release: "5.0"
latest: false
---
---
product: Salesforce Marketing Cloud Connector
version: 5.0
---

# Troubleshooting Salesforce Marketing Cloud Connector 5.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To troubleshoot Anypoint Connector for Salesforce Marketing Cloud (Salesforce Marketing Cloud
Connector), become familiar with the information about interpreting commonly thrown exception
messages.

## Enable SSL Logging

Enable SSL logs to investigate an issue related to TLS communications.

Set your SSL log level depending on your required level of detail:

1.  Enable only SSL log details:

    `javax.net.debug=ssl`

2.  Enable only handshaking details. (The handshake protocol is a series of messages exchanged over
    the record protocol.)

    `javax.net.debug=ssl:handshake`

3.  Enable handshaking details and SSL details at the same time:

    `javax.net.debug=ssl, handshake`

4.  Enable the dumping of all details and traffic data:

    `javax.net.debug=all`

    > [!NOTE] This option is very verbose and under normal circumstances is not necessary.

> [!WARNING] SSL logging results in a performance impact for HTTPS or other TLS connections. Enable
> SSL logging only to troubleshoot a specific issue and do not enable it for extended periods. SSL
> logging produces a significant amount of log messages and can inundate your log file if it is left
> enabled and unattended.

To enable SSL logs:

Set the debug parameter as an argument in the runtime configuration for the application.

1.  In Studio, right-click on the project and select **Run > Run Configurations**.

2.  Go to the **Arguments** tab and add `-M-Djavax.net.debug=ssl` in the **VM arguments** section.

## Enable Verbose Exception Logging

Enable verbose exception logs to show a complete stack trace of the error instead of the default
truncated output:

1.  In Studio, right-click on the project and select **Run > Run Configurations**.

2.  Go to the **Arguments** tab and append the arguments in the **VM arguments** section to add the
    `mule.verbose.exceptions` property. For example:

    `-XX:PermSize=128M -XX:MaxPermSize=256M -Dmule.verbose.exceptions=true`

## Enable Verbose Logging

To get a better understanding of why an application’s interaction with Salesforce Marketing Cloud
Connector is failing, temporarily enable verbose logging for the connector.

Remember to always disable enhanced verbosity after troubleshooting, because it can affect your Mule
application’s performance.

To enable verbose logging in the configuration file:

1.  Access Anypoint Studio and navigate to the **Package Explorer** view.

2.  Open your application’s project name.

3.  Open the `src/main/resources` folder.

4.  Open the `log4j2.xml` file inside the folder.

5.  Add an `<AsyncLogger>` tag inside the `<Loggers>` tag:

    ```xml
    			<Loggers>
    				...
    				<AsyncLogger name="com.mulesoft.connectors.salesforce.marketing" level="DEBUG"/>
    				...
    			</Loggers>
    ```

6.  Save your application changes.

7.  Click the project name in **Package Explorer** and then click **Run** > **Run As** > **Mule
    Application**.

## Understand Commonly Thrown Exceptions

Here is a list of commonly thrown exception messages and how to interpret them:

- SFDC-MARKETING-CLOUD:CONNECTIVITY

  Either a connection could not be established or there is a connectivity error.

- SFDC-MARKETING-CLOUD:ERROR\_RESPONSE

  The external service responds with an error.

- SFDC-MARKETING-CLOUD:INVALID\_INPUT

  The provided input data for an operation is not valid.

- SFDC-MARKETING-CLOUD:PARSING

  An error occurs when parsing the input or output data to XML.

- SFDC-MARKETING-CLOUD:RETRY\_EXHAUSTED

  The maximum number of retries for the operation is reached.

## See Also

- [Introduction to Anypoint Connectors](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Marketing Cloud Connector Reference](https://docs.mulesoft.com/salesforce-marketing-cloud-connector/5.0/salesforce-mktg-connector-reference)

- [Salesforce Help](https://help.salesforce.com)

- [Known Issues](https://help.salesforce.com/s/issues)
