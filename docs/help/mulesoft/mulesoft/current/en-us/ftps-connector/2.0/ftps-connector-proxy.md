---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b9b5a1efe86779d8a9734c49122ffa02dbf4fe0930ff2a471946104ea1296524
title: Configuring a Proxy for FTPS Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/ftps-connector/2.0/ftps-connector-proxy.md
canonical_url: https://docs.mulesoft.com/ftps-connector/2.0/ftps-connector-proxy
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a53b762ce23d1b8d50ffc519c5f6adaea6828b5912496f51ed2a7366f56b21a4
description: MuleSoft Documentation Site
products:
  - FTPS Connector
release: "2.0"
latest: false
---
---
product: FTPS Connector
version: 2.0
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

![FTPS Connector Global Element Configuration window with Proxy field set to HTTPS tunnel proxy](/mulesoft/current/en-us/ftps-connector/2.0/_images/ftps-proxy-configuration.png)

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

- [Salesforce Help](https://help.salesforce.com)
