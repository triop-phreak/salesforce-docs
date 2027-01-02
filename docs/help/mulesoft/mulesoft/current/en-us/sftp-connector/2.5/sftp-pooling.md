---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c98f0a5f16c6e3cfcdc6c3a6cd0e6abfc1d5c3e162ca0ce90ce69fdd124fa3be
title: Disable Pooling in the SFTP Connector Configuration
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/sftp-connector/2.5/sftp-pooling.md
canonical_url: https://docs.mulesoft.com/sftp-connector/2.5/sftp-pooling
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 43b1021285e8d70665cc5f48980195200166293ee45e34a30b2f662a9472c4ce
description: MuleSoft Documentation Site
products:
  - SFTP Connector
release: "2.5"
latest: false
---
---
product: SFTP Connector
version: 2.5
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

![SFTP Connection pooling configuration in Studio](/mulesoft/current/en-us/sftp-connector/2.5/_images/sftp-pooling.png)

## See Also

- [SFTP Connector Examples](https://docs.mulesoft.com/sftp-connector/2.5/sftp-examples)

- [Salesforce Help](https://help.salesforce.com)
