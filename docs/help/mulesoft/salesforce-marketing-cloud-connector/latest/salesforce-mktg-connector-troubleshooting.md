---
product: Salesforce Marketing Cloud Connector
version: 6.0
is-latest-version: true
---

# Troubleshooting Salesforce Marketing Cloud Connector 6.0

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

## Troubleshoot Outbound TLS

Match the failure to the client that made the call. The connector TLS context doesn’t cover every
path.

- The connector HTTP client sends SOAP requests and retrieves an explicit HTTP or HTTPS **WSDL file
  URL**. Imports that this locator fetches use that client. The client applies the connector TLS
  context and the proxy configuration. A failed retrieval on this path doesn’t retry through the JVM
  `URLConnection` client.

- The JVM `URLConnection` client retrieves the derived
  `[https://<service-host>/etframework.wsdl](https://\<service-host\>/etframework.wsdl)` address
  when **WSDL file URL** is empty. That retrieval uses the JVM TLS policy. The connector TLS context
  and the connector proxy don’t apply to that retrieval.

- The runtime acquires and renews OAuth Client Credentials tokens separately from the SOAP client.
  The TLS configuration and the proxy on this connection don’t apply to token acquisition and
  renewal. Those settings apply only to SOAP calls. See
  [Client Credentials](../../mule-sdk/latest/client-credentials).

Check trust, host name, and negotiation separately.

- Confirm that the truststore contains the peer certificate chain. The handshake fails when the
  issuer is missing or untrusted.

- Confirm that the host name on the certificate matches the host that you call.

- Confirm that the runtime, the JDK, the security policy, and the peer can negotiate a shared
  protocol. Enabling TLS 1.3 doesn’t establish hybrid key exchange by itself. Hybrid key exchange
  succeeds when the HTTP service, the selected JSSE provider, the security policy, and the peer
  offer a common hybrid key-exchange group. Hybrid groups are key-exchange groups. Cipher suite
  settings don’t select hybrid groups. Confirm the negotiated group on the path that failed.

When you diagnose the failure, keep certificate and host name validation enabled. Don’t set the
truststore **Insecure** field to `true` to bypass validation, and don’t log credentials or message
payloads.

To investigate the handshake, set `javax.net.debug=ssl:handshake`. After the investigation, remove
the setting and redact secrets from any log that you keep. **Enable SSL Logging** and
`javax.net.debug=all` record message contents. An inbound HTTP Listener keystore error is separate
from this outbound TLS configuration.

See [Configure Outbound TLS](./#outbound-tls) and
[Configure TLS with Keystores and Truststores](../../mule-runtime/latest/tls-configuration).

## See Also

- [Introduction to Anypoint Connectors](../../connectors/introduction/introduction-to-anypoint-connectors)

- [Salesforce Marketing Cloud Connector Reference](salesforce-mktg-connector-reference)

- [Salesforce Help](https://help.salesforce.com)

- [Known Issues](https://help.salesforce.com/s/issues)
