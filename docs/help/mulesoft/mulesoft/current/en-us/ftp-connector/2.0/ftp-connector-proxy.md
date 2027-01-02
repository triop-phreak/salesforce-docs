---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 34c8c481b069a3a3d98e93ef6e506678bdf8e9faf2d5fa61b5c9ca8399238a63
title: Configuring a Proxy for FTP Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/ftp-connector/2.0/ftp-connector-proxy.md
canonical_url: https://docs.mulesoft.com/ftp-connector/2.0/ftp-connector-proxy
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6fa2a3d43eaa27f62692a172347264ecb65b4087e3dd261faf8ca04d79f34cf7
description: MuleSoft Documentation Site
products:
  - FTP Connector
release: "2.0"
latest: false
---
---
product: FTP Connector
version: 2.0
---

# Configuring a Proxy for FTP Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for FTP (FTP Connector) enables you to configure an HTTP or HTTPS tunnel proxy.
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

![FTP Connector Global Element Configuration window with Proxy field set to HTTPS tunnel proxy](/mulesoft/current/en-us/ftp-connector/2.0/_images/ftp-proxy-configuration.png)

In the **Configuration XML** tab, the configuration `ftp:https-tunnel-proxy` looks like this:

```xml
<ftp:config name="FTP_Config" >
		<ftp:connection host="ftp" username="user123" password="pass123" >
			<ftp:proxy >
				<ftp:https-tunnel-proxy host="localhost" port="3129" username="userprox" password="passprox" >
					<tls:context >
						<tls:trust-store insecure="true" />
					</tls:context>
				</ftp:https-tunnel-proxy>
			</ftp:proxy>
		</ftp:connection>
	</ftp:config>
```

## See Also

- [FTP Connector Examples](https://docs.mulesoft.com/ftp-connector/2.0/ftp-examples)

- [Salesforce Help](https://help.salesforce.com)
