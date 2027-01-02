---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 94a18be7e9fbf96d8bed7ff9854810bbb9cfc864620cd832328c9e2b37cf5d39
title: Connect to an FTP Server Example
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/ftp-connector/2.0/ftp-connection.md
canonical_url: https://docs.mulesoft.com/ftp-connector/2.0/ftp-connection
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 246ab11a28d002df70327214424c3443935dc2dcc1c6daf63b633b06e7d3539b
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

# Connect to an FTP Server Example

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To configure the global element to connect to an FTP server, follow these steps:

1.  Select the name of the connector in the Studio canvas.

2.  Select the operation in the Studio canvas.

3.  In the configuration screen for the operation, click the plus sign (**+**) next to **Connector
    configuration** to access the global element configuration fields.

4.  On the **General** tab, specify the connection information for the connector.

5.  Set **Working Directory** to `${workingDir}`.  
    This is the root of every relative path used with this connector. The value defaults to the
    remote server.

6.  Set **Host** to specify the SFTP server host, for example, `localhost` or `192.168.0.1`.

7.  Set **Port** to `${ftpPort}`.

8.  Set **Username** to `anonymous` and **Password** to `password`.

9.  On the **Advanced** tab, optionally specify the timeout configuration and reconnection strategy.

10. Click **Test Connection** to confirm that Mule can connect with the specified server.

11. Click **OK**.

![FTP Connector Global Element Configuration](/mulesoft/current/en-us/ftp-connector/2.0/_images/ftp-global-configuration.png)

In the **Configuration XML** tab of your Studio canvas, the configuration `ftp:config` looks like
this:

```xml
<ftp:config name="FTP_Config" doc:name="FTP Config" doc:id="" >
  <ftp:connection workingDir="${workingDir}" host="localhost"
    port="${ftpPort}" username="anonymous" password="password" />
</ftp:config>
```

## See Also

- [FTP Connector Examples](https://docs.mulesoft.com/ftp-connector/2.0/ftp-examples)

- [Salesforce Help](https://help.salesforce.com)
