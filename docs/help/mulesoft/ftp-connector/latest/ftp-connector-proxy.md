---
product: FTP Connector
version: 3.0
is-latest-version: true
---

# Configuring a Proxy for FTP Connector

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for FTP (FTP Connector) enables you to configure an HTTP or HTTPS tunnel proxy.
**Proxy host** is required. **Proxy port** defaults to `3128`. If the HTTPS tunnel proxy presents an
untrusted certificate, the connection fails with `FTP:CONNECTIVITY`.

The following example shows how to configure the **Proxy Configuration** field:

1.  In Studio, select your FTP Connector operation from the canvas.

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

![FTP Connector Global Element Configuration window with Proxy field set to HTTPS tunnel proxy](_images/ftp-proxy-configuration.png)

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

- [FTP Connector Examples](ftp-examples)

- [Salesforce Help](https://help.salesforce.com)
