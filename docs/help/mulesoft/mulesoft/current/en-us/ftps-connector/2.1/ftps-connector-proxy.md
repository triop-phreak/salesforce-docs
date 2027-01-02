---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0ce474d3885c2815695d7e3ccd7f6d0eb5b0b0b7169af1943674151b99c13249
title: Configuring a Proxy for FTPS Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/ftps-connector/2.1/ftps-connector-proxy.md
canonical_url: https://docs.mulesoft.com/ftps-connector/2.1/ftps-connector-proxy
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6da39eb568a9e132d6219c7fb42299d4b8e3c3558031a3bbeeec1ae9ca73d75c
description: MuleSoft Documentation Site
products:
  - FTPS Connector
release: "2.1"
latest: false
---
---
product: FTPS Connector
version: 2.1
---

# Configuring a Proxy for FTPS Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for FTPS (FTPS Connector) enables you to configure an HTTP or HTTPS tunnel proxy.
The following example shows how to configure the **Proxy** field:

1.  In Studio, select your FTP Connector operation from the canvas.

2.  In the configuration screen for the operation, click the plus sign (**+**) next to **Connector
    configuration** to access the global element configuration fields.

3.  On the **General** tab, specify the connection information for the connector.

4.  Set **Proxy** to **Https tunnel proxy**.

5.  Set **TLS Configuration** to **Edit inline**.

6.  For **Trust Store Configuration**, select **Insecure**.

7.  Set the following fields:

    - **Proxy host**: `localhost`

    - **Proxy port**: `3129`

    - **Proxy username**: `userprox`

    - **Proxy host**: `passprox`

8.  Click **OK**.

![FTPS Connector Global Element Configuration window with Proxy field set to HTTPS tunnel proxy](/mulesoft/current/en-us/ftps-connector/2.1/_images/ftps-proxy-configuration.png)

In the **Configuration XML** tab, the configuration `ftp:https-tunnel-proxy` looks like this:

```xml
<ftps:config name="FTPS_Config">
		<ftps:connection >
			<ftps:proxy >
				<ftps:https-tunnel-proxy host="localhost" port="3129" username="proxuserftps" password="passproxftps" >
					<tls:context >
						<tls:trust-store insecure="true" />
					</tls:context>
				</ftps:https-tunnel-proxy>
			</ftps:proxy>
		</ftps:connection>
	</ftps:config>
```

## See Also

- [MuleSoft Help Center](https://help.mulesoft.com)
