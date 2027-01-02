---
product: FTP Connector
version: 3.0
is-latest-version: true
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
    remote server. The connection checks this directory when it connects. If the directory doesn’t
    exist, the connection fails with `FTP:FILE_DOESNT_EXIST`. If the path is a file, the connection
    fails with `FTP:FILE_IS_NOT_DIRECTORY`. If the directory exists and the server refuses to change
    to it, the connection fails with `FTP:CONNECTIVITY`.

6.  Set **Host** to specify the FTP server host, for example, `localhost` or `192.168.0.1`.

7.  Set **Port** to `${ftpPort}`.

8.  Set **Username** to `anonymous` and **Password** to `password`.

9.  On the **Advanced** tab, optionally specify the timeout configuration and reconnection strategy.

10. Click **Test Connection** to confirm that Mule can connect with the specified server.

11. Click **OK**.

![FTP Connector Global Element Configuration](_images/ftp-global-configuration.png)

In the **Configuration XML** tab of your Studio canvas, the configuration `ftp:config` looks like
this:

```xml
<ftp:config name="FTP_Config" doc:name="FTP Config" doc:id="" >
  <ftp:connection workingDir="${workingDir}" host="localhost"
    port="${ftpPort}" username="anonymous" password="password" />
</ftp:config>
```

## See Also

- [FTP Connector Examples](ftp-examples)

- [Salesforce Help](https://help.salesforce.com)
