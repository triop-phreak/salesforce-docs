---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 570c9b0b5cd469f56bfef9c0bb45e1efdc5b56aca6a8535fa0a35c75b09554f2
title: Configuring a Proxy for FTPS Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/ftps-connector/latest/ftps-connector-proxy.md
canonical_url: https://docs.mulesoft.com/ftps-connector/latest/ftps-connector-proxy
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 43b6aead15d7029131fb90984b7d810e0a143947a61b0217a7522541d575e549
description: MuleSoft Documentation Site
products:
  - FTPS Connector
release: "3.0"
latest: true
---
---
product: FTPS Connector
version: 3.0
is-latest-version: true
---

# Configuring a Proxy for FTPS Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for FTPS (FTPS Connector) enables you to configure an HTTP or HTTPS tunnel proxy.
**Proxy host** is required. **Proxy port** defaults to `3128`. **Proxy username** and **Proxy
password** are optional and are required only if the proxy server is authenticated. If the TLS
handshake with the HTTPS tunnel proxy fails, for example because the proxy presents an untrusted
certificate, the connection fails with `FTPS:TLS_HANDSHAKE_FAILED`.

The following example shows how to configure the **Proxy Configuration** field:

1.  In Studio, select your FTPS Connector operation from the canvas.

2.  In the configuration screen for the operation, click the plus sign (**+**) next to **Connector
    configuration** to access the global element configuration fields.

3.  On the **General** tab, specify the connection information for the connector.

4.  On the **Proxy** tab, set **Proxy Configuration** to **Https tunnel proxy**.

5.  Set **TLS Configuration** to **Edit inline**.

6.  For **Trust Store Configuration**, select **Insecure**.

7.  Set the following fields:

    - **Proxy host**: `localhost`

    - **Proxy port**: `3129`

    - **Proxy username**: `userprox`

    - **Proxy password**: `passprox`

8.  Click **OK**.

![FTPS Connector Global Element Configuration window with Proxy field set to HTTPS tunnel proxy](/mulesoft/current/en-us/ftps-connector/latest/_images/ftps-proxy-configuration.png)

In the **Configuration XML** tab, the configuration `ftps:https-tunnel-proxy` looks like this:

```xml
<ftps:config name="FTPS_Config">
		<ftps:connection host="ftps" username="user123" password="pass123" >
			<ftps:proxy >
				<ftps:https-tunnel-proxy host="localhost" port="3129" username="userprox" password="passprox" >
					<tls:context >
						<tls:trust-store insecure="true" />
					</tls:context>
				</ftps:https-tunnel-proxy>
			</ftps:proxy>
		</ftps:connection>
	</ftps:config>
```

The **Insecure** trust store is shown only as an example. In production, configure a trust store
that contains the proxy certificate.

## See Also

- [Https Tunnel Proxy reference](https://docs.mulesoft.com/ftps-connector/latest/ftps-documentation#HttpsTunnelProxy)

- [Salesforce Help](https://help.salesforce.com)
