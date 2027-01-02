---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 044161ac6961cfd436c3797141b510fb281da4a6ca3540cb93e96f2b7ee48fe6
title: Disable Pooling in the FTP Connector Configuration
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/ftp-connector/latest/ftp-pooling.md
canonical_url: https://docs.mulesoft.com/ftp-connector/latest/ftp-pooling
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 61d4b8b2be8d786060ca15e14e5f9f29b77c2b1a2bce27ca764fdaa4b283a8b3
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

- [FTP Connector Examples](https://docs.mulesoft.com/ftp-connector/latest/ftp-examples)

- [Salesforce Help](https://help.salesforce.com)
