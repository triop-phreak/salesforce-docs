---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 35a4de1407de3ce054397eaea919a1ffda293f550c7af36466d77891f3f3b083
title: Configuring a Proxy for FTP Connector
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/ftp-connector/latest/ftp-connector-proxy.md
canonical_url: https://docs.mulesoft.com/ftp-connector/latest/ftp-connector-proxy
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9fd3be2a51e874ea963dae076f2dba28dd6e3305f6b82ba1e823754a779b5d78
description: MuleSoft Documentation Site
products:
  - FTP Connector
release: "3.0"
latest: true
---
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

![FTP Connector Global Element Configuration window with Proxy field set to HTTPS tunnel proxy](/mulesoft/current/en-us/ftp-connector/latest/_images/ftp-proxy-configuration.png)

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

- [FTP Connector Examples](https://docs.mulesoft.com/ftp-connector/latest/ftp-examples)

- [Salesforce Help](https://help.salesforce.com)
