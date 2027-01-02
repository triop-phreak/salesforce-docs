---
product: FTP Connector
version: 3.0
is-latest-version: true
---

# Disable Pooling in the FTP Connector Configuration

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Disable connection pooling in the Anypoint Connector for FTP (FTP Connector) configuration to ensure
no connection is active if there is nothing to transfer.

1.  In Studio, navigate to the **Global Elements** tab.

2.  Click **Create**.

3.  Type `ftp`.

4.  Select **FTP Connector**.

5.  Click **OK**.

6.  In the **Global Elements** properties tab, click the **Advanced** tab.

7.  Set **Pooling profile** to **Edit inline**.

8.  Set the values of **Max active**, **Max idle**, and **Max wait** to `0` to ensure that no
    connection is active if there is nothing to transfer.

## See Also

- [FTP Connector Examples](ftp-examples)

- [Salesforce Help](https://help.salesforce.com)
