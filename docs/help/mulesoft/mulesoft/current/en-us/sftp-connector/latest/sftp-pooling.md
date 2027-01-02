---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 07d9e5ee6f8dffbdf544e774552b9d604b8624e9d6d9999d476b1676598ab436
title: Disable Pooling in the SFTP Connector Configuration
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/sftp-connector/latest/sftp-pooling.md
canonical_url: https://docs.mulesoft.com/sftp-connector/latest/sftp-pooling
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d8c0dbac901b89d1b3d0391ae20a9f8956ae13cfaf868bc2d00b0bc553d8af3d
description: MuleSoft Documentation Site
products:
  - SFTP Connector
release: "2.8"
latest: true
---
---
product: SFTP Connector
version: 2.8
is-latest-version: true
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

![SFTP Connection pooling configuration in Studio](/mulesoft/current/en-us/sftp-connector/latest/_images/sftp-pooling.png)

## See Also

- [SFTP Connector Examples](https://docs.mulesoft.com/sftp-connector/latest/sftp-examples)

- [Salesforce Help](https://help.salesforce.com)
