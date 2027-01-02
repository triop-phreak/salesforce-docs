---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6d51b791ff70b5da6a2c710174b306225af41d7b5593118560e98807981b1623
title: Disable Pooling in the SFTP Connector Configuration
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/sftp-connector/2.6/sftp-pooling.md
canonical_url: https://docs.mulesoft.com/sftp-connector/2.6/sftp-pooling
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b440ed5e986e5a576a62a34e254eafdaee25211f4992d536ff2a416814de48a2
description: MuleSoft Documentation Site
products:
  - SFTP Connector
release: "2.6"
latest: false
---
---
product: SFTP Connector
version: 2.6
---

# Disable Pooling in the SFTP Connector Configuration

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Disable connection pooling in the Anypoint Connector for SFTP (SFTP Connector) configuration to make
sure no connection is active if there is nothing to transfer.

1.  In Studio, navigate to the **Global Elements** tab.

2.  Select the **SFTP Connector** config.

3.  Click **Edit**.

4.  In the Global Elements properties tab, click the **Advanced** tab.

5.  Set **Pooling profile** to **Edit inline**.

6.  Set the values of **Max active**, **Max idle**, and **Max wait** to `0` to ensure that no
    connection is active if there is nothing to transfer.

![SFTP Connection pooling configuration in Studio](/mulesoft/current/en-us/sftp-connector/2.6/_images/sftp-pooling.png)

## See Also

- [SFTP Connector Examples](https://docs.mulesoft.com/sftp-connector/2.6/sftp-examples)

- [Salesforce Help](https://help.salesforce.com)
